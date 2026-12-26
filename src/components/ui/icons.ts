import type { ComponentType } from 'react'

export type IconComponent = ComponentType<{ size?: number; stroke?: number }>

export {
  IconChevronRight as ChevronRightIcon,
  IconChevronUp as ChevronUpIcon,
  IconCommand as CommandIcon,
  IconHome as HomeIcon,
  IconKeyboard as KeyboardIcon,
  IconMoon as MoonIcon,
  IconRocket as RocketIcon,
  IconSun as SunIcon,
  IconTool as ToolIcon,
} from '@tabler/icons-react'
