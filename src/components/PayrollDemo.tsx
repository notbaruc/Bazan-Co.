import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n/config';
import es from '../i18n/locales/payroll.es.json';
import en from '../i18n/locales/payroll.en.json';
import './PayrollDemo.css';

i18n.addResourceBundle('es', 'payroll', es);
i18n.addResourceBundle('en', 'payroll', en);

// Guided example only. Each row is a snapshot of A, B and C after one step.
const states = [
  ['pending', 'pending', 'paid'],
  ['changed', 'pending', 'paid'],
  ['outdated', 'ready', 'paid'],
  ['ready', 'ready', 'paid'],
] as const;

interface Props {
  close: () => void;
  contact: string;
  onContact: () => void;
}

export function PayrollDemo({ close, contact, onContact }: Props) {
  const { t } = useTranslation('payroll');
  const dialog = useRef<HTMLDialogElement>(null);
  const advance = useRef<HTMLButtonElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    dialog.current?.showModal();
    advance.current?.focus();
  }, []);

  return createPortal(
    <dialog
      ref={dialog}
      className="pay-demo"
      aria-labelledby="pay-title"
      aria-describedby="pay-notice pay-note"
      onClose={close}
    >
      <div className="pay-top">
        <span id="pay-notice">{t('notice')}</span>
        <button aria-label={t('close')} onClick={() => dialog.current?.close()}>
          ×
        </button>
      </div>
      <h2 id="pay-title">{t('title')}</h2>
      <div className="pay-progress" aria-hidden="true">
        {states.map((_, i) => (
          <i key={i} data-active={i <= step} />
        ))}
      </div>
      <p id="pay-note" role="status" aria-atomic="true">
        {t('notes.' + step)}
      </p>
      <dl>
        {states[step].map((status, i) => (
          <div key={i} data-status={status}>
            <dt>
              {t('record')} <strong>{['A', 'B', 'C'][i]}</strong>
            </dt>
            <dd>{t(status)}</dd>
          </div>
        ))}
      </dl>
      <div className="pay-actions">
        <button
          ref={advance}
          className="primary"
          onClick={() => setStep((step + 1) % states.length)}
        >
          {t('actions.' + step)} <span aria-hidden="true">{step === 3 ? '↺' : '→'}</span>
        </button>
        {step > 0 && step < 3 && (
          <button
            onClick={() => {
              setStep(0);
              advance.current?.focus();
            }}
          >
            {t('reset')}
          </button>
        )}
      </div>
      <a
        href="#contacto"
        onClick={() => {
          dialog.current?.close();
          onContact();
        }}
      >
        {contact} <span aria-hidden="true">↓</span>
      </a>
    </dialog>,
    document.body
  );
}
