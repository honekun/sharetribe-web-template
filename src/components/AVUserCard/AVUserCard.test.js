import React from 'react';
import '@testing-library/jest-dom';

import { renderWithProviders as render, testingLibrary } from '../../util/testHelpers';
import AVUserCard from './AVUserCard';

const { screen } = testingLibrary;

const mockUser = {
  id: { uuid: 'user-1' },
  attributes: {
    profile: {
      displayName: 'Ana García',
      publicData: { storeName: 'Mi Tienda' },
    },
  },
  profileImage: {
    attributes: {
      variants: {
        'square-small2x': { url: 'https://example.com/avatar.jpg' },
      },
    },
  },
};

const mockMedia = {
  image: {
    attributes: {
      variants: {
        original800: { url: 'https://example.com/override.jpg' },
      },
    },
  },
};

describe('AVUserCard', () => {
  it('renders nothing when user has no id', () => {
    const { container } = render(<AVUserCard user={{}} />);
    expect(container.firstChild).toBeNull();
  });

  it('links to the user ProfilePage', () => {
    render(<AVUserCard user={mockUser} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', expect.stringContaining('user-1'));
  });

  it('shows the block title as the card text', () => {
    render(<AVUserCard user={mockUser} overrideTitle="Custom Name" />);
    expect(screen.getByText('Custom Name')).toBeInTheDocument();
    expect(screen.queryByText('Mi Tienda')).toBeNull();
  });

  it('shows no text without a block title', () => {
    const { container } = render(<AVUserCard user={mockUser} />);
    expect(screen.queryByText('Mi Tienda')).toBeNull();
    expect(screen.queryByText('Ana García')).toBeNull();
    expect(container.querySelector('[class*="nameWrapper"]')).toBeNull();
  });

  it('treats a blank block title as no title', () => {
    const { container } = render(<AVUserCard user={mockUser} overrideTitle="   " />);
    expect(container.querySelector('[class*="nameWrapper"]')).toBeNull();
    expect(screen.getByRole('link')).toHaveAccessibleName('Mi Tienda');
  });

  it('shows profile image when no overrideMedia', () => {
    const { container } = render(<AVUserCard user={mockUser} />);
    expect(container.querySelector('img')).toHaveAttribute('src', 'https://example.com/avatar.jpg');
  });

  it('overrideMedia takes priority over profile image', () => {
    const { container } = render(<AVUserCard user={mockUser} overrideMedia={mockMedia} />);
    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      'https://example.com/override.jpg'
    );
  });

  it('treats the image as decorative so the title is announced once', () => {
    const { container } = render(<AVUserCard user={mockUser} overrideTitle="Custom Name" />);
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByRole('link')).toHaveAccessibleName('Custom Name');
    expect(screen.getByRole('link')).not.toHaveAttribute('aria-label');
  });

  it('labels a text-less card with the store name, then the display name', () => {
    const { unmount } = render(<AVUserCard user={mockUser} />);
    expect(screen.getByRole('link')).toHaveAccessibleName('Mi Tienda');
    unmount();

    const userNoStore = {
      id: { uuid: 'user-3' },
      attributes: { profile: { displayName: 'Carlos Ruiz', publicData: {} } },
    };
    render(<AVUserCard user={userNoStore} />);
    expect(screen.getByRole('link')).toHaveAccessibleName('Carlos Ruiz');
  });

  it('renders the title initial in the placeholder when no image is available', () => {
    const userNoImage = {
      id: { uuid: 'user-2' },
      attributes: { profile: { displayName: 'Beatriz López' } },
    };
    const { container } = render(<AVUserCard user={userNoImage} overrideTitle="Bea" />);
    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByText('B')).toBeInTheDocument();
  });

  it('renders an empty placeholder without image or block title', () => {
    const userNoImage = {
      id: { uuid: 'user-4' },
      attributes: { profile: { displayName: 'Diana Paz' } },
    };
    const { container } = render(<AVUserCard user={userNoImage} />);
    const placeholder = container.querySelector('[class*="imagePlaceholder"]');
    expect(placeholder).toHaveAttribute('aria-hidden', 'true');
    expect(placeholder).toBeEmptyDOMElement();
    expect(screen.getByRole('link')).toHaveAccessibleName('Diana Paz');
  });

  it('matches snapshot with a block title', () => {
    const { asFragment } = render(<AVUserCard user={mockUser} overrideTitle="Custom Name" />);
    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('matches snapshot without a block title', () => {
    const { asFragment } = render(<AVUserCard user={mockUser} />);
    expect(asFragment().firstChild).toMatchSnapshot();
  });
});
