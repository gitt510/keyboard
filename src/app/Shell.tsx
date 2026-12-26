import type { ReactNode } from 'react'
import { ActionIcon, AppShell, Center, Stack, Tooltip, UnstyledButton } from '@mantine/core'
import { FRAME_HEADER_HEIGHT, FrameActions, type IconComponent, KeyboardIcon } from '../components/ui'

export type RailItem<K extends string> = {
  key: K
  label: string
  icon: IconComponent
}

// the frame of the app: a rail on the left at every width, and the page beside it
export function Shell<K extends string>({
  items,
  current,
  onSelect,
  onHome,
  actions,
  children,
}: {
  items: RailItem<K>[]
  current: K
  onSelect: (key: K) => void
  onHome: () => void
  actions: ReactNode
  children: ReactNode
}) {
  return (
    // breakpoint 0 keeps Mantine from widening the navbar to the full screen on narrow windows
    <AppShell navbar={{ width: 64, breakpoint: 0 }}>
      <AppShell.Navbar>
        <Center
          h={FRAME_HEADER_HEIGHT}
          style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}
        >
          <UnstyledButton
            component="a"
            href="/"
            aria-label="keyboard home"
            display="flex"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return
              e.preventDefault()
              onHome()
            }}
          >
            <KeyboardIcon size={28} stroke={1.75} />
          </UnstyledButton>
        </Center>
        <Stack align="center" gap="xs" p="xs" component="nav" aria-label="Layers">
          {items.map((item) => {
            const active = item.key === current
            return (
              <Tooltip key={item.key} label={item.label} position="right">
                <ActionIcon
                  size="xl"
                  variant={active ? 'light' : 'subtle'}
                  color={active ? undefined : 'gray'}
                  aria-label={item.label}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onSelect(item.key)}
                >
                  <item.icon size={22} stroke={1.75} />
                </ActionIcon>
              </Tooltip>
            )
          })}
        </Stack>
      </AppShell.Navbar>
      <AppShell.Main h="100dvh">
        <FrameActions value={actions}>{children}</FrameActions>
      </AppShell.Main>
    </AppShell>
  )
}
