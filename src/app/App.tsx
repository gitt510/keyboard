import {
  ChevronUpIcon,
  CommandIcon,
  HomeIcon,
  IconButton,
  MoonIcon,
  RocketIcon,
  SunIcon,
  ToolIcon,
  useComputedColorScheme,
  useMantineColorScheme,
} from '../components/ui'
import { useRoute } from '../hooks/useRoute'
import type { LayerName } from '../keymap'
import { Layer } from '../pages/Layer'
import { type RailItem, Shell } from './Shell'

const LAYERS: RailItem<LayerName>[] = [
  { key: 'base', label: 'Base', icon: HomeIcon },
  { key: 'lower', label: 'Lower', icon: CommandIcon },
  { key: 'raise', label: 'Raise', icon: ChevronUpIcon },
  { key: 'util', label: 'Util', icon: ToolIcon },
  { key: 'launch', label: 'Launch', icon: RocketIcon },
]

export function App() {
  const [layer, go] = useRoute()
  const { setColorScheme } = useMantineColorScheme()
  const dark = useComputedColorScheme('light') === 'dark'

  return (
    <Shell
      items={LAYERS}
      current={layer}
      onSelect={go}
      onHome={() => go('base')}
      actions={
        <IconButton
          label={dark ? 'Light theme' : 'Dark theme'}
          icon={dark ? SunIcon : MoonIcon}
          onClick={() => setColorScheme(dark ? 'light' : 'dark')}
        />
      }
    >
      <Layer name={layer} title={LAYERS.find((l) => l.key === layer)!.label} />
    </Shell>
  )
}
