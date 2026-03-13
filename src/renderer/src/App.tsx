import { useRef } from 'react'
import {
  ActionButtonRow,
  Content,
  DraggableTopBar,
  FloatingNoteTitle,
  MarkdownEditor,
  NotePreviewList,
  RootLayout,
  Sidebar
} from './components'

const App = () => {
  const contentContainerRef = useRef<HTMLDivElement>(null)

  const resetScroll = () => {
    contentContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <DraggableTopBar />
      <RootLayout>
        <Sidebar className="p-2">
          <ActionButtonRow className="flex justify-between mt-1" />
          <NotePreviewList className="mt-3 space-y-1" onSelect={resetScroll} />
        </Sidebar>
        <Content
          className="border-l bg-zinc-900/50 border-l-white/20 flex flex-col h-screen"
          ref={contentContainerRef}
        >
          <FloatingNoteTitle className="pt-2" />
          <MarkdownEditor className="flex-grow h-0 overflow-auto" />
        </Content>
      </RootLayout>
    </>
  )
}

export default App
