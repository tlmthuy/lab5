import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from '../LoginForm';

// Exercise 4.1: Integration Testing a Form
test('should display success message on valid submission', async () => {
  render(<LoginForm />);
  
  const emailInput = screen.getByLabelText(/email/i);
  const passwordInput = screen.getByLabelText(/password/i);
  const submitButton = screen.getByRole('button', { name: /login/i });

  // Act: Simulate user typing and clicking
  await userEvent.type(emailInput, 'student@uit.edu.vn');
  await userEvent.type(passwordInput, 'password123');
  await userEvent.click(submitButton);

  // Assert: Check for success message (findByText handles async)
  const successMsg = await screen.findByText(/welcome back/i);
  expect(successMsg).toBeInTheDocument();
});