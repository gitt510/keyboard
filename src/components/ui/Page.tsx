import type { ReactNode } from 'react'
import { Box } from '@mantine/core'

// the body of a page; as wide as its content, so a board wider than the window scrolls sideways
export const Page = ({ children }: { children: ReactNode }) => (
  <Box w="max-content" px={{ base: 'md', sm: 'xl' }} py="lg">
    {children}
  </Box>
)
