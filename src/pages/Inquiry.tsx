import { useTranslation } from 'react-i18next';

export default function Inquiry() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#0a192f] p-6 pb-32 flex flex-col items-center justify-center text-center">
      <div className="bg-[#112240] p-8 rounded-2xl border border-[#233554] max-w-md w-full">
        <h1 className="text-2xl font-bold text-[#ccd6f6] mb-4">{t('inquiry')}</h1>
        <p className="text-[#8892b0]">
          {t('inquiry_description')}
        </p>
      </div>
    </div>
  );
}
