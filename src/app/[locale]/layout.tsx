import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import { HERO_IMAGE, SITE_URL, hreflangAlternates, localizedPath } from '@/lib/site';

const HOME_PATH = '/';

const LOCALE_META = {
  nl: {
    pageTitle: 'Zinneke Pis (Het Zinneke) – Waar staat de hond in Brussel?',
    pageDescription:
      'Zoek de bronzen hond bij het paaltje aan de Kartuizersstraat 35 in Brussel. Bekijk de kaart en de wandeling vanaf de Grote Markt via de Beurs.',
    ogTitle: 'Zinneke Pis (Het Zinneke) – Waar staat de hond in Brussel?',
    ogDescription:
      'Zoek de bronzen hond bij het paaltje aan de Kartuizersstraat 35 in Brussel. Bekijk de kaart en de wandeling vanaf de Grote Markt via de Beurs.',
    ogImageAlt: 'Het Zinneke, beter bekend als Zinneke Pis, in Brussel',
    htmlLang: 'nl-BE',
    ogLocale: 'nl_BE',
  },
  en: {
    pageTitle: 'Zinneke Pis (Het Zinneke) – Where to Find Brussels’ Peeing Dog',
    pageDescription:
      'Look for the bronze dog beside a bollard at 35 Rue des Chartreux, about a 10-minute walk from Grand Place via the Bourse. See the map and all three Pis statues.',
    ogTitle: 'Zinneke Pis (Het Zinneke) – Where to Find Brussels’ Peeing Dog',
    ogDescription:
      'Look for the bronze dog beside a bollard at 35 Rue des Chartreux, about a 10-minute walk from Grand Place via the Bourse. See the map and all three Pis statues.',
    ogImageAlt: 'Het Zinneke, better known as Zinneke Pis, in Brussels',
    htmlLang: 'en',
    ogLocale: 'en_US',
  },
  fr: {
    pageTitle: 'Zinneke Pis (Het Zinneke) à Bruxelles – Où voir le chien ?',
    pageDescription:
      'Au 35 rue des Chartreux, cherchez le chien en bronze près d’une borne. Comptez dix minutes à pied depuis la Grand-Place par la Bourse. Plan et itinéraire.',
    ogTitle: 'Zinneke Pis (Het Zinneke) à Bruxelles – Où voir le chien ?',
    ogDescription:
      'Au 35 rue des Chartreux, cherchez le chien en bronze près d’une borne. Comptez dix minutes à pied depuis la Grand-Place par la Bourse. Plan et itinéraire.',
    ogImageAlt: 'Het Zinneke, plus connu sous le nom de Zinneke Pis, à Bruxelles',
    htmlLang: 'fr-BE',
    ogLocale: 'fr_BE',
  },
  zh: {
    pageTitle: '布鲁塞尔尿尿狗 Zinneke Pis（Het Zinneke）在哪里？地图与步行路线',
    pageDescription:
      '从布鲁塞尔大广场经交易所步行约 10 分钟，到 Rue des Chartreux 35 号路口找路桩旁的青铜尿尿狗。查看地图，分清尿尿小童、尿尿女孩和尿尿狗的位置。',
    ogTitle: '布鲁塞尔尿尿狗 Zinneke Pis（Het Zinneke）在哪里？地图与步行路线',
    ogDescription:
      '从布鲁塞尔大广场经交易所步行约 10 分钟，到 Rue des Chartreux 35 号路口找路桩旁的青铜尿尿狗。查看地图，分清尿尿小童、尿尿女孩和尿尿狗的位置。',
    ogImageAlt: '布鲁塞尔 Zinneke Pis，又称 Het Zinneke',
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
  },
} as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const key = (locale in LOCALE_META ? locale : 'en') as keyof typeof LOCALE_META;
  const meta = LOCALE_META[key];
  const selfUrl = localizedPath(locale, HOME_PATH);

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.pageTitle,
    description: meta.pageDescription,
    // Leave indexing at its default so Next.js can emit noindex alone on 404s.
    icons: { icon: '/favicon.ico' },
    alternates: {
      canonical: selfUrl,
      languages: hreflangAlternates(routing.locales, HOME_PATH),
    },
    openGraph: {
      title: meta.ogTitle,
      description: meta.ogDescription,
      url: selfUrl,
      siteName: 'Zinneke Pis Brussels',
      locale: meta.ogLocale,
      type: 'website',
      images: [
        {
          url: HERO_IMAGE,
          width: 1200,
          height: 800,
          alt: meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.ogTitle,
      description: meta.ogDescription,
      images: [HERO_IMAGE],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const key = (locale in LOCALE_META ? locale : 'en') as keyof typeof LOCALE_META;
  const meta = LOCALE_META[key];

  return (
    <html lang={meta.htmlLang} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
