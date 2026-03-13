import { cn } from '@renderer/utils'
import { ComponentProps } from 'react'

export const RootLayout = ({ children, className, ...props }: ComponentProps<'main'>) => {
  return (
    <main {...props} className={cn('flex flex-row h-screen', className)}>
      {children}
    </main>
  )
}

export const Sidebar = ({ className, children, ...props }: ComponentProps<'aside'>) => {
  return (
    <aside className={cn('w-[250px] mt-10 h-[100vh + 10px', className)} {...props}>
      {children}
    </aside>
  )
}

// < react 19
// export const Content = forwardRef<HTMLDivElement, ComponentProps<'div'>>(
//   ({ children, className, ...props }, ref) => {
//     return (
//       <div ref={ref} className={cn('flex-1 overflow-auto', className)} {...props}>
//         {children}
//       </div>
//     )
//   }
// )
// Content.displayName = 'Content'

// >= react 19
export const Content = ({ children, className, ref, ...props }: ComponentProps<'div'>) => {
  return (
    <div ref={ref} className={cn('flex-1 overflow-auto', className)} {...props}>
      {children}
    </div>
  )
}
