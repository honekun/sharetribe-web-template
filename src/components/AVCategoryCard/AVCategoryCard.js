import React from 'react';
import classNames from 'classnames';

import { useConfiguration } from '../../context/configurationContext';
import { stringify } from '../../util/urlHelpers';
import { getCategoryCardSearchParams } from '../../extensions/searchFilters/avCategorySearch';

import { NamedLink, ResponsiveImage } from '../../components';
import css from './AVCategoryCard.module.css';

// Variants ordered smallest → largest so ResponsiveImage builds a srcSet that
// browsers can pick from. CMS image assets expose these `original*` keys.
const IMAGE_VARIANTS = ['original400', 'original800', 'original1200', 'original2400'];

// Format slug as sentence case (Spanish convention for category labels):
// only the first word is capitalized; everything else stays lowercase.
// Used only for the image alt / link label — never as visible card text.
const formatCategoryName = id => {
  const lower = (id || '')
    .replace(/-/g, ' ')
    .toLowerCase()
    .trim();
  return lower ? lower.charAt(0).toUpperCase() + lower.slice(1) : '';
};

/**
 * AVCategoryCard
 *
 * Simple card showing a category image, with the block title overlaid at the bottom.
 * Without a title the card shows no text (the formatted category ID only labels the
 * image/link for assistive technology).
 * Links to the search page filtered by one category or a group at the same depth.
 *
 * @component
 * @param {Object} props
 * @param {string} props.categoryId  - category ID or comma-separated IDs from the CMS block name
 * @param {string?} props.name       - visible card title (from block title); no text when empty
 * @param {Object?} props.media      - CMS image asset: { fieldType:'image', alt, image: { attributes: { variants } } }
 * @param {string?} props.className
 */
const AVCategoryCard = props => {
  const { categoryId, media, className } = props;
  const name = (props.name || '').trim();
  const config = useConfiguration();
  const { categories = [], key = 'categoryLevel' } = config.categoryConfiguration || {};
  const searchParams = getCategoryCardSearchParams(categoryId, categories, key);
  const image = media?.image;
  const hasImage = !!image?.attributes?.variants;
  const fallbackLabel = formatCategoryName(categoryId);
  const alt = media?.alt || name || fallbackLabel;
  // A text-less link with no image would have no accessible name.
  const ariaLabel = !name && !hasImage ? fallbackLabel || undefined : undefined;

  const CardLink = searchParams ? NamedLink : 'div';
  const linkProps = searchParams
    ? { name: 'SearchPage', to: { search: `?${stringify(searchParams)}` }, ariaLabel }
    : {};

  return (
    <CardLink {...linkProps} className={classNames(css.root, className)}>
      <div className={css.imageWrapper}>
        {hasImage ? (
          <ResponsiveImage
            className={css.image}
            alt={alt}
            image={image}
            variants={IMAGE_VARIANTS}
            sizes="(max-width: 767px) 50vw, 25vw"
          />
        ) : (
          <div className={css.imagePlaceholder} />
        )}
        {name ? (
          <div className={css.overlay}>
            <span className={css.name}>{name}</span>
          </div>
        ) : null}
      </div>
    </CardLink>
  );
};

export default React.memo(AVCategoryCard);
