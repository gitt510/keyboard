import type { ReactNode } from 'react'
import { Box, Group, Text, Tooltip } from '@mantine/core'

const UNIT = 56
const GAP = 4

export const KeyRow = ({ children }: { children: ReactNode }) => (
  <Group gap={GAP} wrap="nowrap">
    {children}
  </Group>
)

const Corner = ({ side, children }: { side: 'left' | 'right'; children: ReactNode }) => (
  <Text span pos="absolute" top={3} {...{ [side]: 5 }} fz={10} lh={1.2} c="dimmed" ff="monospace">
    {children}
  </Text>
)

// one keycap; width is in key units, and a dot marks a cap whose note shows on hover
export const KeyCap = ({
  tap,
  shift,
  hold,
  origin,
  note,
  width = 1,
  held = false,
  dimmed = false,
}: {
  tap: string
  shift?: string
  hold?: string
  origin?: string
  note?: string
  width?: number
  held?: boolean
  dimmed?: boolean
}) => (
  <Tooltip label={note} disabled={!note} multiline maw={320}>
    <Box
      pos="relative"
      flex="none"
      w={width * UNIT + (width - 1) * GAP}
      h={UNIT}
      display="flex"
      opacity={dimmed ? 0.35 : 1}
      bg="var(--mantine-color-default)"
      style={{
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        borderRadius: 'var(--mantine-radius-md)',
        border: `1px solid var(${held ? '--mantine-primary-color-filled' : '--mantine-color-default-border'})`,
      }}
    >
      {origin && <Corner side="left">{origin}</Corner>}
      {shift && <Corner side="right">{shift}</Corner>}
      <Text span size="sm" ff="monospace">
        {tap}
      </Text>
      {hold && (
        <Text span fz={10} lh={1.2} c="dimmed" ff="monospace">
          {hold}
        </Text>
      )}
      {note && (
        <Box
          pos="absolute"
          bottom={4}
          right={4}
          w={5}
          h={5}
          bg="var(--mantine-primary-color-filled)"
          style={{ borderRadius: '50%' }}
        />
      )}
    </Box>
  </Tooltip>
)
