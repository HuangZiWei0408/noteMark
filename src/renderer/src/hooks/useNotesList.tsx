import { noteAtom, selectedNoteIndexAtom } from '@renderer/store'
import { useAtom, useAtomValue } from 'jotai'

export const useNotesList = ({ onSelect }: { onSelect?: () => void }) => {
  const notes = useAtomValue(noteAtom)

  const [selectedNoteIndex, setSelectedNoteIndex] = useAtom(selectedNoteIndexAtom)

  const handleNoteSelect = (index: number) => {
    setSelectedNoteIndex(index)
    onSelect?.()
  }

  return {
    notes,
    selectedNoteIndex,
    handleNoteSelect
  }
}
