import React from 'react';
import classNames from 'classnames';
import { NamedLink } from '../../components';
import css from './AVUserCard.module.css';

/**
 * AVUserCard
 *
 * Carousel card for a marketplace user.
 * Links to the user's public profile page (/u/:id).
 *
 * Visible name: only the CMS block title (overrideTitle). Without one the card
 * shows no text at all; the user's store/display name only labels the link for
 * assistive technology.
 * Image priority: overrideMedia (CMS block image) → profile image
 *
 * @param {Object}  props.user          - denormalised user entity from marketplaceData
 * @param {string?} props.overrideTitle - visible name from CMS block title
 * @param {Object?} props.overrideMedia - CMS image asset object from block media
 * @param {string?} props.className
 */
const AVUserCard = props => {
  const { user, overrideTitle, overrideMedia, className } = props;

  const userId = user?.id?.uuid;
  const profile = user?.attributes?.profile || {};
  const storeName = profile.publicData?.storeName || null;
  const displayName = profile.displayName || '';

  const visibleName = (overrideTitle || '').trim();
  // Accessible name for a text-less card (no block title): the link would
  // otherwise have no name, since the image is decorative.
  const ariaLabel = visibleName ? undefined : storeName || displayName || undefined;

  // Image from CMS block media (same structure as AVCategoryCard)
  const mediaVariants = overrideMedia?.image?.attributes?.variants || {};
  const mediaUrl =
    (
      mediaVariants['original800'] ||
      mediaVariants['original400'] ||
      mediaVariants['original1200'] ||
      Object.values(mediaVariants)[0]
    )?.url || null;

  // Fallback: profile image from SDK
  const profileVariants = user?.profileImage?.attributes?.variants || {};
  const profileUrl =
    profileVariants['square-small2x']?.url || profileVariants['square-small']?.url || null;

  const imageUrl = mediaUrl || profileUrl;

  if (!userId) return null;

  return (
    <NamedLink
      name="ProfilePage"
      params={{ id: userId }}
      className={classNames(css.root, className)}
      ariaLabel={ariaLabel}
    >
      <div className={css.imageWrapper}>
        {/* The link carries the name (visible text or aria-label), so the image and
            the initial are decorative: naming them too would announce it twice. */}
        {imageUrl ? (
          <img src={imageUrl} alt="" className={css.image} />
        ) : (
          <div className={css.imagePlaceholder} aria-hidden="true">
            {visibleName ? (
              <span className={css.initials}>{visibleName.charAt(0).toUpperCase()}</span>
            ) : null}
          </div>
        )}
        {visibleName ? (
          <div className={css.nameWrapper}>
            <span className={css.name}>{visibleName}</span>
          </div>
        ) : null}
      </div>
    </NamedLink>
  );
};

export default AVUserCard;
