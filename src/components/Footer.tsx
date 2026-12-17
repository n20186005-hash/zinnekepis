import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  const tt = useTranslations('topics');
  const locale = useLocale();
  const regionLang = locale === 'fr' || locale === 'nl' ? locale : 'en';
  const prefix = `/${locale}`;

  return (
    <footer
      className="py-12 px-4 sm:px-6"
      style={{ background: 'var(--bg-tertiary)', borderTop: '1px solid var(--border-color)' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-8 mb-8">
          <div className="max-w-md">
            <h3 className="font-display text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              Zinneke Pis
            </h3>
            <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
              {t('officialResourcesTitle')}
            </p>
            <div className="flex flex-col gap-2">
              <a href="https://www.belgium.be/" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.belgium')}
              </a>
              <a href="https://www.brussels.be/" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.brussels')}
              </a>
              <a href={`https://be.brussels/${regionLang}`} target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.brusselsRegion')}
              </a>
              <a href={t('tourismUrl')} target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.visitBrussels')}
              </a>
              <a href="https://diplomatie.belgium.be/" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.belgiumDiplomacy')}
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-4 text-sm">
            <div className="flex flex-col gap-2">
              <a href={`${prefix}/location-and-map`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
                {tt('locationAndMap.linkTitle')}
              </a>
              <a href={`${prefix}/public-transport`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
                {tt('publicTransport.linkTitle')}
              </a>
              <a href={`${prefix}/history`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
                {tt('history.linkTitle')}
              </a>
              <a href={`${prefix}/manneken-pis`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
                {tt('mannekenPis.linkTitle')}
              </a>
              <a href={`${prefix}/brussels-pis-statues`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
                {tt('statues.linkTitle')}
              </a>
              <a href={`${prefix}/zinneke-pis-to-manneken-pis`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
                {tt('route.linkTitle')}
              </a>
            </div>
            <div className="flex flex-wrap gap-4">
            <a href={`${prefix}/privacy-policy`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {t('privacy')}
            </a>
            <a href={`${prefix}/terms-of-service`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {t('terms')}
            </a>
            <a href={`${prefix}/cookie-settings`} style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {t('cookies')}
            </a>
            </div>
          </div>
        </div>

        <div
          className="pt-6 text-center text-sm space-y-4"
          style={{ borderTop: '1px solid var(--border-color)', color: 'var(--text-muted)' }}
        >
          <p>{t('rights')}</p>
          <p className="text-xs max-w-3xl mx-auto leading-relaxed">{t('disclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
