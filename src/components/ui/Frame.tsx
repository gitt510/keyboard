import { createContext, type ReactNode, use } from 'react'
import { Box, Breadcrumbs, Group, Text, Title } from '@mantine/core'
import { ChevronRightIcon } from './icons'

// the rail's logo cell shares this height, so the two bottom borders form one line
export const FRAME_HEADER_HEIGHT = 56

const Actions = createContext<ReactNode>(null)
export const FrameActions = Actions.Provider

// a fixed content header (breadcrumbs, aside, app-wide actions) over a scrolling body; the last crumb is the h1
export const Frame = ({
  crumbs,
  aside,
  children,
}: {
  crumbs: string[]
  aside?: ReactNode
  children: ReactNode
}) => (
  <Box h="100%" display="flex" style={{ flexDirection: 'column' }}>
    <Group
      component="header"
      h={FRAME_HEADER_HEIGHT}
      px={{ base: 'md', sm: 'xl' }}
      flex="none"
      justify="space-between"
      wrap="nowrap"
      style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}
    >
      <Breadcrumbs
        component="nav"
        aria-label="Breadcrumb"
        separator={<ChevronRightIcon size={14} stroke={1.75} />}
        separatorMargin={6}
        c="dimmed"
      >
        {crumbs.map((crumb, i) =>
          i === crumbs.length - 1 ? (
            <Title key={crumb} order={1} size="sm" fw={600} c="var(--mantine-color-text)">
              {crumb}
            </Title>
          ) : (
            <Text key={crumb} size="sm">
              {crumb}
            </Text>
          ),
        )}
      </Breadcrumbs>
      <Group gap="md" wrap="nowrap">
        {aside}
        {use(Actions)}
      </Group>
    </Group>
    <Box flex={1} mih={0} style={{ overflow: 'auto' }}>
      {children}
    </Box>
  </Box>
)
