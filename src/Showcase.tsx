import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  AboutModal,
  ActionList,
  ActionListGroup,
  ActionListItem,
  Alert,
  AlertActionCloseButton,
  AlertGroup,
  Badge,
  Banner,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  CardBody,
  CardTitle,
  Content,
  Flex,
  FlexItem,
  HelperText,
  HelperTextItem,
  InputGroup,
  InputGroupItem,
  InputGroupText,
  Label,
  LabelGroup,
  Masthead,
  MastheadBrand,
  MastheadContent,
  MastheadLogo,
  MastheadMain,
  MastheadToggle,
  Nav,
  NavItem,
  NavList,
  Page,
  PageSection,
  PageSidebar,
  PageSidebarBody,
  PageToggleButton,
  Popover,
  Progress,
  ProgressMeasureLocation,
  ProgressStep,
  ProgressStepper,
  ProgressVariant,
  Switch,
  Tab,
  TabTitleText,
  Tabs,
  TextInput,
  Title,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
} from '@patternfly/react-core'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import BarsIcon from '@patternfly/react-icons/dist/esm/icons/bars-icon'
import SearchIcon from '@patternfly/react-icons/dist/esm/icons/search-icon'
import logo from '@patternfly/react-core/dist/styles/assets/images/PF-IconLogo-color.svg'

type ShowcaseProps = {
  user: string
  onLogout: () => void
}

const sections = [
  ['tabs', 'Tabs'],
  ['about-modal', 'About modal'],
  ['action-list', 'Action list'],
  ['alert', 'Alert'],
  ['badges', 'Badges'],
  ['banner', 'Banner'],
  ['breadcrumbs', 'Breadcrumbs'],
  ['buttons', 'Buttons'],
  ['helper-text', 'Helper text'],
  ['input-group', 'Input group'],
  ['label', 'Label'],
  ['navigation', 'Navigation'],
  ['popover', 'Popover'],
  ['progress', 'Progress'],
  ['progress-stepper', 'Progress stepper'],
  ['switch', 'Switch'],
  ['table', 'Table'],
  ['toggle-group', 'Toggle group'],
  ['tooltip', 'Tooltip'],
] as const

type SectionId = (typeof sections)[number][0]

type TabVariant = 'default' | 'box' | 'box-secondary' | 'filled' | 'subtab' | 'vertical'

const tabVariants: [TabVariant, string][] = [
  ['default', 'Default'],
  ['box', 'Box'],
  ['box-secondary', 'Box light'],
  ['filled', 'Filled'],
  ['subtab', 'Subtab'],
  ['vertical', 'Vertical'],
]

type TabKey = 'status' | 'actions' | 'forms' | 'navigation' | 'data' | 'overlays'

const tabFor: Record<SectionId, TabKey> = {
  tabs: 'status',
  'alert': 'status',
  'banner': 'status',
  'badges': 'status',
  'label': 'status',
  'progress': 'status',
  'progress-stepper': 'status',
  'buttons': 'actions',
  'action-list': 'actions',
  'toggle-group': 'actions',
  'input-group': 'forms',
  'helper-text': 'forms',
  'switch': 'forms',
  'breadcrumbs': 'navigation',
  'navigation': 'navigation',
  'table': 'data',
  'about-modal': 'overlays',
  'popover': 'overlays',
  'tooltip': 'overlays',
}

function Example({ id, title, children }: { id: SectionId; title: string; children: ReactNode }) {
  return (
    <Card id={id} isCompact>
      <CardTitle>
        <Title headingLevel="h2" size="lg">
          {title}
        </Title>
      </CardTitle>
      <CardBody>{children}</CardBody>
    </Card>
  )
}

const people = [
  { name: 'Ada Lovelace', role: 'Engineer', status: 'Active', joined: '1843' },
  { name: 'Grace Hopper', role: 'Admiral', status: 'Active', joined: '1944' },
  { name: 'Alan Turing', role: 'Researcher', status: 'Away', joined: '1936' },
  { name: 'Katherine Johnson', role: 'Mathematician', status: 'Offline', joined: '1953' },
]

export default function Showcase({ user, onLogout }: ShowcaseProps) {
  const [activeNav, setActiveNav] = useState<SectionId>('tabs')
  const [activeTab, setActiveTab] = useState<TabKey>('status')
  const [tabVariant, setTabVariant] = useState<TabVariant>('box')
  const tabsWrapRef = useRef<HTMLDivElement>(null)

  // Keep the tab bar's right padding equal to the picker's width.
  useEffect(() => {
    const wrap = tabsWrapRef.current
    const picker = wrap?.querySelector<HTMLElement>('.tab-variants')
    if (!wrap || !picker) return
    const observer = new ResizeObserver(() => {
      wrap.style.setProperty('--tab-variants-width', `calc(${picker.offsetWidth}px + var(--pf-t--global--spacer--md))`)
    })
    observer.observe(picker)
    return () => observer.disconnect()
  }, [])
  const [aboutOpen, setAboutOpen] = useState(false)
  const [alerts, setAlerts] = useState([
    { key: 1, variant: 'success' as const, title: 'Settings saved' },
    { key: 2, variant: 'info' as const, title: 'A new version is available' },
    { key: 3, variant: 'warning' as const, title: 'Your trial ends in 3 days' },
    { key: 4, variant: 'danger' as const, title: 'Could not reach the server' },
  ])
  const [labels, setLabels] = useState(['Design', 'Frontend', 'Trial', 'PatternFly'])
  const [subNav, setSubNav] = useState('overview')
  const [switchOn, setSwitchOn] = useState(true)
  const [switchTwo, setSwitchTwo] = useState(false)
  const [view, setView] = useState('day')
  const [sortIndex, setSortIndex] = useState(0)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const sortKeys = ['name', 'role', 'status', 'joined'] as const
  const sortedPeople = [...people].sort((a, b) => {
    const key = sortKeys[sortIndex]
    const result = a[key].localeCompare(b[key])
    return sortDir === 'asc' ? result : -result
  })
  const sortParams = (columnIndex: number) => ({
    sortBy: { index: sortIndex, direction: sortDir },
    onSort: (_event: unknown, index: number, direction: 'asc' | 'desc') => {
      setSortIndex(index)
      setSortDir(direction)
    },
    columnIndex,
  })

  const goTo = (id: SectionId) => {
    setActiveNav(id)
    setActiveTab(tabFor[id])
    // Wait a frame so the chosen tab's panel is shown before scrolling to it.
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  const masthead = (
    <Masthead>
      <MastheadMain>
        <MastheadToggle>
          <PageToggleButton isHamburgerButton aria-label="Show or hide navigation">
            <BarsIcon />
          </PageToggleButton>
        </MastheadToggle>
        <MastheadBrand>
          <MastheadLogo component="span">
            <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapSm' }}>
              <img src={logo} alt="" height={32} width={32} />
              <Title headingLevel="h1" size="xl">
                Duet
              </Title>
            </Flex>
          </MastheadLogo>
        </MastheadBrand>
      </MastheadMain>
      <MastheadContent className="masthead-content">
        <Flex
          justifyContent={{ default: 'justifyContentFlexEnd' }}
          alignItems={{ default: 'alignItemsCenter' }}
          style={{ width: '100%' }}
        >
          <FlexItem className="masthead-user">{user}</FlexItem>
          <FlexItem>
            <Button variant="secondary" onClick={onLogout}>
              Log out
            </Button>
          </FlexItem>
        </Flex>
      </MastheadContent>
    </Masthead>
  )

  const sidebar = (
    <PageSidebar>
      <PageSidebarBody>
        <Nav onSelect={(_event, item) => goTo(item.itemId as SectionId)} aria-label="Components">
          <NavList>
            {sections.map(([id, label]) => (
              <NavItem key={id} itemId={id} isActive={activeNav === id} preventDefault to={`#${id}`}>
                {label}
              </NavItem>
            ))}
          </NavList>
        </Nav>
      </PageSidebarBody>
    </PageSidebar>
  )

  return (
    <Page masthead={masthead} sidebar={sidebar} isManagedSidebar>
      <PageSection>
        <Content>
          <Title headingLevel="h1">PatternFly component examples</Title>
          <p>Every component below is live, so click around. The side menu is the navigation example.</p>
        </Content>
      </PageSection>
      <PageSection>
        <div ref={tabsWrapRef} className={`tabs-wrap${tabVariant === 'vertical' ? ' is-vertical' : ''}`}>
        <ToggleGroup aria-label="Tab style" className="tab-variants" isCompact>
          {tabVariants.map(([value, label]) => (
            <ToggleGroupItem
              key={value}
              text={label}
              buttonId={`tab-variant-${value}`}
              isSelected={tabVariant === value}
              onChange={() => setTabVariant(value)}
            />
          ))}
        </ToggleGroup>
        <Tabs
          id="tabs"
          activeKey={activeTab}
          onSelect={(_event, key) => setActiveTab(key as TabKey)}
          aria-label="Component groups"
          isBox={tabVariant === 'box' || tabVariant === 'box-secondary'}
          variant={tabVariant === 'box-secondary' ? 'secondary' : 'default'}
          isFilled={tabVariant === 'filled'}
          isSubtab={tabVariant === 'subtab'}
          isVertical={tabVariant === 'vertical'}
        >
          <Tab eventKey="status" title={<TabTitleText>Status</TabTitleText>}>
            <Flex direction={{ default: 'column' }} gap={{ default: 'gapLg' }} className="tab-panel">
              <Example id="alert" title="Alert">
                <AlertGroup>
                  {alerts.map((alert) => (
                    <Alert
                      key={alert.key}
                      isInline
                      variant={alert.variant}
                      title={alert.title}
                      actionClose={
                        <AlertActionCloseButton
                          onClose={() => setAlerts((all) => all.filter((a) => a.key !== alert.key))}
                        />
                      }
                    />
                  ))}
                </AlertGroup>
                {alerts.length === 0 && <Content>All alerts closed. Log out and back in to reset.</Content>}
              </Example>
              <Example id="banner" title="Banner">
                <Flex direction={{ default: 'column' }} gap={{ default: 'gapSm' }}>
                  <Banner>Default banner</Banner>
                  <Banner status="success">Success banner</Banner>
                  <Banner status="warning">Warning banner</Banner>
                  <Banner status="danger">Danger banner</Banner>
                  <Banner color="purple">Purple banner</Banner>
                </Flex>
              </Example>
              <Example id="badges" title="Badges">
                <Flex gap={{ default: 'gapMd' }}>
                  <Badge>7</Badge>
                  <Badge isRead>24</Badge>
                  <Badge>999+</Badge>
                  <Badge isDisabled>3</Badge>
                </Flex>
              </Example>
              <Example id="label" title="Label (with closer)">
                <LabelGroup numLabels={10}>
                  {labels.map((text, index) => (
                    <Label
                      key={text}
                      color={(['blue', 'green', 'purple', 'orange'] as const)[index % 4]}
                      onClose={() => setLabels((all) => all.filter((l) => l !== text))}
                    >
                      {text}
                    </Label>
                  ))}
                </LabelGroup>
                {labels.length === 0 && <Content>All labels closed. Log out and back in to reset.</Content>}
              </Example>
              <Example id="progress" title="Progress">
                <Flex direction={{ default: 'column' }} gap={{ default: 'gapMd' }}>
                  <Progress value={33} title="Uploading files" />
                  <Progress value={100} title="Backup" variant={ProgressVariant.success} />
                  <Progress value={62} title="Disk space" variant={ProgressVariant.warning} measureLocation={ProgressMeasureLocation.outside} />
                  <Progress value={18} title="Import" variant={ProgressVariant.danger} size="sm" />
                </Flex>
              </Example>
              <Example id="progress-stepper" title="Progress stepper">
                <ProgressStepper aria-label="Setup steps">
                  <ProgressStep variant="success" id="step-1" titleId="step-1-title" description="Done">
                    Account
                  </ProgressStep>
                  <ProgressStep variant="success" id="step-2" titleId="step-2-title" description="Done">
                    Profile
                  </ProgressStep>
                  <ProgressStep variant="info" isCurrent id="step-3" titleId="step-3-title" description="In progress">
                    Team
                  </ProgressStep>
                  <ProgressStep variant="pending" id="step-4" titleId="step-4-title">
                    Review
                  </ProgressStep>
                </ProgressStepper>
              </Example>
            </Flex>
          </Tab>
          <Tab eventKey="actions" title={<TabTitleText>Actions</TabTitleText>}>
            <Flex direction={{ default: 'column' }} gap={{ default: 'gapLg' }} className="tab-panel">
              <Example id="buttons" title="Buttons">
                <Flex gap={{ default: 'gapSm' }}>
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="tertiary">Tertiary</Button>
                  <Button variant="danger">Danger</Button>
                  <Button variant="warning">Warning</Button>
                  <Button variant="link">Link</Button>
                  <Button variant="plain" aria-label="Search">
                    <SearchIcon />
                  </Button>
                  <Button variant="primary" isLoading>
                    Loading
                  </Button>
                  <Button variant="primary" isDisabled>
                    Disabled
                  </Button>
                </Flex>
              </Example>
              <Example id="action-list" title="Action list">
                <ActionList>
                  <ActionListGroup>
                    <ActionListItem>
                      <Button variant="primary">Save</Button>
                    </ActionListItem>
                    <ActionListItem>
                      <Button variant="secondary">Preview</Button>
                    </ActionListItem>
                  </ActionListGroup>
                  <ActionListGroup>
                    <ActionListItem>
                      <Button variant="link">Cancel</Button>
                    </ActionListItem>
                  </ActionListGroup>
                </ActionList>
              </Example>
              <Example id="toggle-group" title="Toggle group">
                <ToggleGroup aria-label="Calendar view">
                  {['day', 'week', 'month'].map((option) => (
                    <ToggleGroupItem
                      key={option}
                      text={option[0].toUpperCase() + option.slice(1)}
                      buttonId={`view-${option}`}
                      isSelected={view === option}
                      onChange={() => setView(option)}
                    />
                  ))}
                </ToggleGroup>
              </Example>
            </Flex>
          </Tab>
          <Tab eventKey="forms" title={<TabTitleText>Forms</TabTitleText>}>
            <Flex direction={{ default: 'column' }} gap={{ default: 'gapLg' }} className="tab-panel">
              <Example id="input-group" title="Input group">
                <Flex direction={{ default: 'column' }} gap={{ default: 'gapMd' }}>
                  <InputGroup>
                    <InputGroupItem isFill>
                      <TextInput aria-label="Search" placeholder="Search components" />
                    </InputGroupItem>
                    <InputGroupItem>
                      <Button variant="control" aria-label="Search" icon={<SearchIcon />} />
                    </InputGroupItem>
                  </InputGroup>
                  <InputGroup>
                    <InputGroupText>$</InputGroupText>
                    <InputGroupItem isFill>
                      <TextInput aria-label="Amount" type="number" defaultValue="100" />
                    </InputGroupItem>
                    <InputGroupText>.00</InputGroupText>
                  </InputGroup>
                </Flex>
              </Example>
              <Example id="helper-text" title="Helper text">
                <HelperText>
                  <HelperTextItem>Default helper text.</HelperTextItem>
                  <HelperTextItem variant="indeterminate">Must be at least 8 characters.</HelperTextItem>
                  <HelperTextItem variant="warning">This name is already in use.</HelperTextItem>
                  <HelperTextItem variant="success">Looks good.</HelperTextItem>
                  <HelperTextItem variant="error">This field is required.</HelperTextItem>
                </HelperText>
              </Example>
              <Example id="switch" title="Switch">
                <Flex direction={{ default: 'column' }} gap={{ default: 'gapMd' }}>
                  <Switch
                    id="switch-notifications"
                    label="Email notifications"
                    isChecked={switchOn}
                    onChange={(_event, checked) => setSwitchOn(checked)}
                  />
                  <Switch
                    id="switch-dark"
                    label="Compact mode"
                    isChecked={switchTwo}
                    onChange={(_event, checked) => setSwitchTwo(checked)}
                    isReversed
                  />
                  <Switch id="switch-disabled" label="Disabled" isChecked isDisabled />
                </Flex>
              </Example>
            </Flex>
          </Tab>
          <Tab eventKey="navigation" title={<TabTitleText>Navigation</TabTitleText>}>
            <Flex direction={{ default: 'column' }} gap={{ default: 'gapLg' }} className="tab-panel">
              <Example id="breadcrumbs" title="Breadcrumbs">
                <Breadcrumb>
                  <BreadcrumbItem to="#breadcrumbs">Home</BreadcrumbItem>
                  <BreadcrumbItem to="#breadcrumbs">Projects</BreadcrumbItem>
                  <BreadcrumbItem to="#breadcrumbs">Duet</BreadcrumbItem>
                  <BreadcrumbItem isActive>Settings</BreadcrumbItem>
                </Breadcrumb>
              </Example>
              <Example id="navigation" title="Navigation">
                <Content style={{ marginBottom: 'var(--pf-t--global--spacer--md)' }}>
                  The side menu is a vertical nav. Here is the horizontal style:
                </Content>
                <Nav variant="horizontal-subnav" onSelect={(_event, item) => setSubNav(String(item.itemId))} aria-label="Horizontal example">
                  <NavList>
                    {['overview', 'activity', 'members', 'settings'].map((id) => (
                      <NavItem key={id} itemId={id} isActive={subNav === id} preventDefault to={`#${id}`}>
                        {id[0].toUpperCase() + id.slice(1)}
                      </NavItem>
                    ))}
                  </NavList>
                </Nav>
              </Example>
            </Flex>
          </Tab>
          <Tab eventKey="data" title={<TabTitleText>Data</TabTitleText>}>
            <Flex direction={{ default: 'column' }} gap={{ default: 'gapLg' }} className="tab-panel">
              <Example id="table" title="Table">
                <Table aria-label="People" variant="compact">
                  <Thead>
                    <Tr>
                      <Th sort={sortParams(0)}>Name</Th>
                      <Th sort={sortParams(1)}>Role</Th>
                      <Th sort={sortParams(2)}>Status</Th>
                      <Th sort={sortParams(3)}>Joined</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {sortedPeople.map((person) => (
                      <Tr key={person.name}>
                        <Td dataLabel="Name">{person.name}</Td>
                        <Td dataLabel="Role">{person.role}</Td>
                        <Td dataLabel="Status">
                          <Label
                            isCompact
                            status={person.status === 'Active' ? 'success' : person.status === 'Away' ? 'warning' : undefined}
                          >
                            {person.status}
                          </Label>
                        </Td>
                        <Td dataLabel="Joined">{person.joined}</Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </Example>
            </Flex>
          </Tab>
          <Tab eventKey="overlays" title={<TabTitleText>Overlays</TabTitleText>}>
            <Flex direction={{ default: 'column' }} gap={{ default: 'gapLg' }} className="tab-panel">
              <Example id="about-modal" title="About modal">
                <Button variant="primary" onClick={() => setAboutOpen(true)}>
                  Show about modal
                </Button>
                <AboutModal
                  isOpen={aboutOpen}
                  onClose={() => setAboutOpen(false)}
                  brandImageSrc={logo}
                  brandImageAlt="PatternFly logo"
                  productName="Duet"
                  trademark="A UI trial, December 2026"
                >
                  <Content>
                    <dl>
                      <dt>Version</dt>
                      <dd>0.0.0</dd>
                      <dt>Design system</dt>
                      <dd>PatternFly 6.7</dd>
                      <dt>Signed in as</dt>
                      <dd>{user}</dd>
                    </dl>
                  </Content>
                </AboutModal>
              </Example>
              <Example id="popover" title="Popover">
                <Popover
                  headerContent="About this popover"
                  bodyContent="Popovers hold more than a tooltip and stay open until you close them."
                  footerContent={<Button variant="link" isInline>Learn more</Button>}
                >
                  <Button variant="secondary">Show popover</Button>
                </Popover>
              </Example>
              <Example id="tooltip" title="Tooltip">
                <Flex gap={{ default: 'gapSm' }}>
                  <Tooltip content="Tooltip on top">
                    <Button variant="secondary">Top</Button>
                  </Tooltip>
                  <Tooltip content="Tooltip on the right" position="right">
                    <Button variant="secondary">Right</Button>
                  </Tooltip>
                  <Tooltip content="Tooltip below" position="bottom">
                    <Button variant="secondary">Bottom</Button>
                  </Tooltip>
                </Flex>
              </Example>
            </Flex>
          </Tab>
        </Tabs>
        </div>
      </PageSection>
    </Page>
  )
}
