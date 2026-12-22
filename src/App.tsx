import { useState, type FormEvent } from 'react'
import {
  ActionGroup,
  Button,
  Form,
  FormGroup,
  FormHelperText,
  HelperText,
  HelperTextItem,
  LoginPage,
  TextInput,
} from '@patternfly/react-core'
import loginBackground from '@patternfly/react-core/dist/styles/assets/images/PF-Bkg-Generic-Light.svg'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // UI test only: nothing is sent anywhere.
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <LoginPage
      backgroundImgSrc={loginBackground}
      loginTitle="Log in to Duet"
      loginSubtitle="Enter your email and password"
      textContent="A UI trial built with PatternFly."
    >
      <Form onSubmit={handleSubmit}>
        <FormGroup label="Email" isRequired fieldId="login-email">
          <TextInput
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            isRequired
            value={email}
            onChange={(_event, value) => setEmail(value)}
          />
        </FormGroup>
        <FormGroup label="Password" isRequired fieldId="login-password">
          <TextInput
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            isRequired
            value={password}
            onChange={(_event, value) => setPassword(value)}
          />
        </FormGroup>
        {submitted && (
          <FormHelperText>
            <HelperText>
              <HelperTextItem variant="indeterminate">
                This is a UI test, so nothing was sent.
              </HelperTextItem>
            </HelperText>
          </FormHelperText>
        )}
        <ActionGroup>
          <Button variant="primary" type="submit" isBlock>
            Log in
          </Button>
        </ActionGroup>
      </Form>
    </LoginPage>
  )
}
