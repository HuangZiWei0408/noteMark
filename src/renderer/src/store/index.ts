import { NoteContent, NoteInfo } from '@shared/models'
import { atom } from 'jotai'
import { unwrap } from 'jotai/utils'

const loadNotes = async () => {
  const notes = await window.context.getNotes()
  return notes.sort((a, b) => b.lastEditTime - a.lastEditTime)
}

export const noteAtomAsync = atom<NoteInfo[] | Promise<NoteInfo[]>>(loadNotes())
export const noteAtom = unwrap(noteAtomAsync, (prev) => prev ?? [])

export const selectedNoteIndexAtom = atom<number | null>(null)

export const selectedNoteAtomAsync = atom(async (get) => {
  const notes = get(noteAtom)
  const selectedNoteIndex = get(selectedNoteIndexAtom)

  if (selectedNoteIndex === null) return null

  const selectedNote = notes[selectedNoteIndex]
  const noteContent = await window.context.readNote(selectedNote.title)

  return {
    ...selectedNote,
    content: noteContent
  }
})

export const selectedNoteAtom = unwrap(selectedNoteAtomAsync, (prev) => prev ?? null)

export const createEmptyNoteAtom = atom(null, async (get, set) => {
  const notes = get(noteAtom)

  const title = await window.context.createNote()

  if (!title) return

  const newNote: NoteInfo = {
    title,
    lastEditTime: Date.now()
  }

  set(noteAtom, [newNote, ...notes.filter((note) => note.title !== title)])

  set(selectedNoteIndexAtom, 0)
})

export const deleteNoteAtom = atom(null, async (get, set) => {
  const notes = get(noteAtom)
  const selectedNote = get(selectedNoteAtom)

  if (!selectedNote) return

  const isDeleted = await window.context.deleteNote(selectedNote.title)

  if (!isDeleted) return

  set(
    noteAtom,
    notes.filter((note) => note.title !== selectedNote.title)
  )

  set(selectedNoteIndexAtom, null)
})

export const saveNoteAtom = atom(null, async (get, set, newContent: NoteContent) => {
  const notes = get(noteAtom)
  const selectedNote = get(selectedNoteAtom)

  if (!selectedNote || notes.length === 0) return

  await window.context.writeNote(selectedNote.title, newContent)

  // update the saved note's last edit time
  set(
    noteAtom,
    notes.map((note) =>
      note.title === selectedNote.title ? { ...note, lastEditTime: Date.now() } : note
    )
  )
})
