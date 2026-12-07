import React from 'react';
import '@testing-library/jest-dom';

import { renderWithProviders as render, testingLibrary } from '../../../../util/testHelpers';
import SectionSelectedUser from './SectionSelectedUser';

const { screen } = testingLibrary;

const defaultProps = {
  sectionId: 'av-selected-users-home',
  defaultClasses: {},
  numColumns: 3,
  options: {},
  blocks: [],
  users: [],
};

const makeUser = (id, name) => ({
  id: { uuid: id },
  attributes: { profile: { displayName: name, publicData: {} } },
});

describe('SectionSelectedUser', () => {
  it('renders without crashing with no users', () => {
    const { container } = render(<SectionSelectedUser {...defaultProps} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('renders section title when provided', () => {
    render(
      <SectionSelectedUser
        {...defaultProps}
        title={{ fieldType: 'heading2', content: 'Nuestros Vendedores' }}
      />
    );
    expect(screen.getByText('Nuestros Vendedores')).toBeInTheDocument();
  });

  it('renders a card for each user', () => {
    const users = [makeUser('u-1', 'Ana García'), makeUser('u-2', 'Beatriz López')];
    render(<SectionSelectedUser {...defaultProps} users={users} />);
    expect(screen.getByRole('link', { name: 'Ana García' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Beatriz López' })).toBeInTheDocument();
  });

  it('shows the block title as card text, and no text for a block without one', () => {
    const users = [makeUser('u-1', 'Ana García'), makeUser('u-2', 'Beatriz López')];
    const blocks = [
      { blockId: 'b1', blockName: 'u-1', title: { fieldType: 'heading3', content: 'Closet Ana' } },
      { blockId: 'b2', blockName: 'u-2' },
    ];
    render(<SectionSelectedUser {...defaultProps} users={users} blocks={blocks} />);
    expect(screen.getByText('Closet Ana')).toBeInTheDocument();
    expect(screen.queryByText('Ana García')).toBeNull();
    expect(screen.queryByText('Beatriz López')).toBeNull();
  });

  it('matches snapshot with empty users', () => {
    const { asFragment } = render(<SectionSelectedUser {...defaultProps} />);
    expect(asFragment().firstChild).toMatchSnapshot();
  });
});
