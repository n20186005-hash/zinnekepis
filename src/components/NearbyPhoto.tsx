'use client';

import { useState } from 'react';
import type { Photo } from '@/data/nearby';

type Props = {
  photo: Photo;
  name: string;
  fallback: string;
  thumbnail: string;
};

export default function NearbyPhoto({ photo, name, fallback, thumbnail }: Props) {
  const [failed, setFailed] = useState(false);
  const version = photo.version ?? '4.0';
  const link = 'font-medium underline underline-offset-4';

  return (
    <figure>
      <div className="relative grid min-h-32 place-items-center">
        {failed ? (
          <a className={link} href={photo.source}>{fallback}</a>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={(image) => {
              if (image?.complete && image.naturalWidth === 0) setFailed(true);
            }}
            className="max-h-72 w-full rounded-lg bg-nature-900 object-contain"
            src={photo.url}
            alt={name}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <figcaption className="mt-2 text-xs leading-relaxed">
        <a className={link} href={photo.source}>{photo.credit} · Wikimedia Commons</a> ·{' '}
        <a className={link} href={`https://creativecommons.org/licenses/by-sa/${version}/`}>CC BY-SA {version}</a>
        {!failed && <> · {thumbnail}</>}
      </figcaption>
    </figure>
  );
}
