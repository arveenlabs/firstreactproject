import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

test('renders the todos title', () => {
  render(<App />);
  expect(screen.getByText('todos')).toBeInTheDocument();
});

test('renders the input placeholder', () => {
  render(<App />);
  expect(screen.getByPlaceholderText('What needs to be done?')).toBeInTheDocument();
});

test('adds a new todo', () => {
  render(<App />);
  const input = screen.getByPlaceholderText('What needs to be done?');
  fireEvent.change(input, { target: { value: 'Buy milk' } });
  fireEvent.submit(input.closest('form'));
  expect(screen.getByText('Buy milk')).toBeInTheDocument();
});

test('completes a todo', () => {
  render(<App />);
  const input = screen.getByPlaceholderText('What needs to be done?');
  fireEvent.change(input, { target: { value: 'Walk the dog' } });
  fireEvent.submit(input.closest('form'));
  const checkboxes = screen.getAllByRole('checkbox');
  // First checkbox is the todo item's checkbox
  fireEvent.click(checkboxes[0]);
  expect(checkboxes[0]).toBeChecked();
});

test('deletes a todo', () => {
  render(<App />);
  const input = screen.getByPlaceholderText('What needs to be done?');
  fireEvent.change(input, { target: { value: 'Read a book' } });
  fireEvent.submit(input.closest('form'));
  const deleteBtn = screen.getAllByTitle('Delete')[0];
  fireEvent.click(deleteBtn);
  expect(screen.queryByText('Read a book')).not.toBeInTheDocument();
});

test('filters active todos', () => {
  render(<App />);
  const input = screen.getByPlaceholderText('What needs to be done?');

  fireEvent.change(input, { target: { value: 'Active task' } });
  fireEvent.submit(input.closest('form'));
  fireEvent.change(input, { target: { value: 'Done task' } });
  fireEvent.submit(input.closest('form'));

  // Complete the second task ("Done task")
  const checkboxes = screen.getAllByRole('checkbox');
  fireEvent.click(checkboxes[1]);

  fireEvent.click(screen.getByText('Active'));
  expect(screen.getByText('Active task')).toBeInTheDocument();
  expect(screen.queryByText('Done task')).not.toBeInTheDocument();
});
