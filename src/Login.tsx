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
import pfLight from '@patternfly/react-core/dist/styles/assets/images/PF-Bkg-Generic-Light.svg'
import pfDark from '@patternfly/react-core/dist/styles/assets/images/PF-Bkg-Generic-Dark.svg'
import feltLight from '@patternfly/react-core/dist/styles/assets/images/Felt-Bkg-Generic-Light.svg'
import feltDark from '@patternfly/react-core/dist/styles/assets/images/Felt-Bkg-Generic-Dark.svg'

type LoginProps = {
  onLogin: (email: string) => void
  isDark: boolean
  isFelt: boolean
}

export default function Login({ onLogin, isDark, isFelt }: LoginProps) {
  const background = isFelt ? (isDark ? feltDark : feltLight) : isDark ? pfDark : pfLight
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const emailMissing = submitted && email.trim() === ''
  const passwordMissing = submitted && password === ''

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // UI test only: any non-empty email and password gets in. Nothing is sent.
    event.preventDefault()
    setSubmitted(true)
    if (email.trim() !== '' && password !== '') onLogin(email.trim())
  }

  return (
    <LoginPage
      backgroundImgSrc={background}
      loginTitle="Log in to Duet"
      loginSubtitle="Enter your email and password"
      textContent="A UI trial built with PatternFly."
    >
      <Form onSubmit={handleSubmit} noValidate>
        <FormGroup label="Email" isRequired fieldId="login-email">
          <TextInput
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            isRequired
            validated={emailMissing ? 'error' : 'default'}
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
            validated={passwordMissing ? 'error' : 'default'}
            value={password}
            onChange={(_event, value) => setPassword(value)}
          />
        </FormGroup>
        {(emailMissing || passwordMissing) && (
          <FormHelperText>
            <HelperText>
              <HelperTextItem variant="error">
                Enter anything in both fields to continue.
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
