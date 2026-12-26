import { Frame, KeyCap, KeyRow, Page, Stack, Text } from '../components/ui'
import { type LayerName, layers, rows } from '../keymap'

export function Layer({ name, title }: { name: LayerName; title: string }) {
  const layer = name === 'base' ? undefined : layers[name]

  return (
    <Frame
      crumbs={['Keyboard', title]}
      aside={layer && <Text size="sm" c="dimmed">{layer.trigger}</Text>}
    >
      <Page>
        <Stack gap={4}>
          {rows.map((row, i) => (
            <KeyRow key={i}>
              {row.map((key) => {
                const override = layer?.keys[key.id]
                const shown = override ?? key
                return (
                  <KeyCap
                    key={key.id}
                    tap={shown.tap}
                    shift={shown.shift}
                    hold={shown.hold}
                    note={layer ? override?.note : key.note}
                    origin={override && key.tap}
                    width={key.width}
                    held={override?.held}
                    dimmed={Boolean(layer) && !override}
                  />
                )
              })}
            </KeyRow>
          ))}
        </Stack>
      </Page>
    </Frame>
  )
}
