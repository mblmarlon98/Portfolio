import { render, screen, fireEvent } from '@testing-library/react';
import Dropdown from './components/Dropdown/Dropdown';
import GameWrapper from './components/GameWrapper/GameWrapper';

test('closed disclosures keep their links out of the accessibility tree', () => {
  render(<Dropdown title="Details"><a href="/project">Project detail</a></Dropdown>);
  expect(screen.queryByRole('link')).toBeNull();
  fireEvent.click(screen.getByRole('button', {name: /Details/}));
  expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('link')).toHaveTextContent('Project detail');
  fireEvent.click(screen.getByRole('button'));
  expect(screen.queryByRole('link')).toBeNull();
});

test('reading a project does not start a game engine', () => {
  const {container} = render(<GameWrapper folderName="pong" />);
  expect(container.querySelector('iframe')).toBeNull();
  expect(screen.getByRole('button', {name: 'Start demo'})).toBeInTheDocument();
});
