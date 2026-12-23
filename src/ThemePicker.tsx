import {
  Button,
  Flex,
  Popover,
  Switch,
  Title,
  ToggleGroup,
  ToggleGroupItem,
} from '@patternfly/react-core'
import PaletteIcon from '@patternfly/react-icons/dist/esm/icons/palette-icon'
import type { ColorScheme, ThemeName, ThemeSettings } from './theme'

type ThemePickerProps = {
  settings: ThemeSettings
  update: (change: Partial<ThemeSettings>) => void
}

const schemes: [ColorScheme, string][] = [
  ['light', 'Light'],
  ['dark', 'Dark'],
  ['system', 'System'],
]

const themes: [ThemeName, string][] = [
  ['default', 'Default'],
  ['felt', 'Felt'],
]

export default function ThemePicker({ settings, update }: ThemePickerProps) {
  const body = (
    <Flex direction={{ default: 'column' }} gap={{ default: 'gapMd' }}>
      <div>
        <Title headingLevel="h3" size="md" style={{ marginBottom: 'var(--pf-t--global--spacer--sm)' }}>
          Color scheme
        </Title>
        <ToggleGroup aria-label="Color scheme">
          {schemes.map(([value, label]) => (
            <ToggleGroupItem
              key={value}
              text={label}
              buttonId={`scheme-${value}`}
              isSelected={settings.scheme === value}
              onChange={() => update({ scheme: value })}
            />
          ))}
        </ToggleGroup>
      </div>
      <div>
        <Title headingLevel="h3" size="md" style={{ marginBottom: 'var(--pf-t--global--spacer--sm)' }}>
          Theme
        </Title>
        <ToggleGroup aria-label="Theme">
          {themes.map(([value, label]) => (
            <ToggleGroupItem
              key={value}
              text={label}
              buttonId={`theme-${value}`}
              isSelected={settings.theme === value}
              onChange={() => update({ theme: value })}
            />
          ))}
        </ToggleGroup>
      </div>
      <Switch
        id="theme-high-contrast"
        label="High contrast"
        isChecked={settings.highContrast}
        onChange={(_event, checked) => update({ highContrast: checked })}
      />
      <Switch
        id="theme-glass"
        label={settings.highContrast ? 'Glass (off with high contrast)' : 'Glass'}
        isChecked={settings.glass && !settings.highContrast}
        isDisabled={settings.highContrast}
        onChange={(_event, checked) => update({ glass: checked })}
      />
    </Flex>
  )

  return (
    <div className="theme-picker">
      <Popover position="bottom-end" headerContent="Appearance" bodyContent={body} aria-label="Appearance">
        <Button variant="secondary" icon={<PaletteIcon />} aria-label="Change theme" />
      </Popover>
    </div>
  )
}
