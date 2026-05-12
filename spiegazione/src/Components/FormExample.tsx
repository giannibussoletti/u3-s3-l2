import { useState } from "react"
import Button from "react-bootstrap/Button"
import Form from "react-bootstrap/Form"

interface FormValues {
  email: string
  password: string
  checkbox: boolean
}

function FormExample() {
  const [values, setValues] = useState<FormValues>({
    email: "",
    password: "",
    checkbox: false,
  })
  return (
    <Form>
      <Form.Group className="mb-3">
        <Form.Label>Email address</Form.Label>
        <Form.Control
          value={values.email}
          onChange={(e) =>
            setValues({
              ...values,
              email: e.target.value,
            })
          }
          type="email"
          placeholder="Enter email"
        />
        <Form.Text className="text-muted">We'll never share your email with anyone else.</Form.Text>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Password</Form.Label>
        <Form.Control
          value={values.password}
          onChange={(e) => {
            setValues({
              ...values,
              password: e.target.value,
            })
          }}
          type="password"
          placeholder="Password"
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Check
          type="checkbox"
          label="Check me out"
          checked={values.checkbox}
          onChange={() => {
            setValues({
              ...values,
              checkbox: true,
            })
          }}
        />
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
  )
}

export default FormExample
