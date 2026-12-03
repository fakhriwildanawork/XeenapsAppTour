import { SweetAlertIcon } from 'sweetalert2';

/**
 * XEENAPS TOAST FACTORY
 * Compact, business-professional notification system using pure Tailwind utilities.
 * - Success: Primary background (#004A74 via bg-primary)
 * - Error: Red background (bg-rose-600)
 * - Info / Warning / Question: Clean neutral surface
 */

const TOAST_STACK_ID = 'xeenaps-toast-stack';
const TOAST_DURATION_MS = 3200;
const TOAST_EXIT_MS = 150;

const ICON_SVGS: Record<SweetAlertIcon, string> = {
  success:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>',
  error:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="9"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
  warning:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  info:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  question:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
};

const CLOSE_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

const SPARKLES_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/><path d="M19 4v4"/><path d="M21 6h-4"/></svg>';

export const STATIC_TOUR_PROMO_TOAST =
  'Want to unlock this feature with your own database & cloud storage? Contact us to get your dedicated Xeenaps app today!';

let lastPromoToastAt = 0;
const PROMO_DEDUPE_MS = 1400;

export const getLastPromoToastAt = (): number => lastPromoToastAt;

export const isStaticTourActive = (): boolean => true;

const DB_STORAGE_WRITE_PATTERN =
  /(database|supabase|storage|upload|file saved|metadata registry|sync failed|registry failed|offline preview|not saved|stay untouched|cannot be deleted|delet(e|ed|ing) is disabled|disabled during tour|disabled in the walkthrough|tour mode uses read-only|sample.*stay intact|changes are not written|tour changes are not saved|tour actions do not modify|storage not configured|storage full|failed to (save|delete|upload|sync|update)|(activity|publication|teaching|project|note|session|cv|theme|question|questions|document|record|item|group|reference|todo|finance|draft) (saved|deleted|updated)|(note|activity|publication|project|session|question|questions|group) deleted|all mind map changes saved|cv configuration saved|save.*failed|delete.*failed)/i;

const getVariantClasses = (icon: SweetAlertIcon): { card: string; iconColor: string } => {
  switch (icon) {
    case 'success':
      return {
        card: 'bg-primary text-white border-primary-dark',
        iconColor: 'text-white',
      };
    case 'error':
      return {
        card: 'bg-rose-600 text-white border-rose-700',
        iconColor: 'text-white',
      };
    case 'warning':
      return {
        card: 'bg-white text-slate-800 border-amber-300',
        iconColor: 'text-amber-500',
      };
    case 'info':
    case 'question':
    default:
      return {
        card: 'bg-white text-slate-800 border-slate-200',
        iconColor: 'text-primary',
      };
  }
};

const getOrCreateToastStack = (): HTMLElement => {
  let stack = document.getElementById(TOAST_STACK_ID);
  if (!stack) {
    stack = document.createElement('div');
    stack.id = TOAST_STACK_ID;
    stack.className =
      'xeenaps-toast-stack fixed top-4 right-4 left-4 sm:left-auto flex flex-col items-end gap-2 pointer-events-none z-[999999]';
    document.body.appendChild(stack);
  }
  return stack;
};

/**
 * High-visibility promotional CTA toast shown whenever a visitor attempts
 * to upload or write into Database / Storage in the Static Tour edition.
 */
export const showTourPromoToast = (): Promise<void> => {
  if (typeof document === 'undefined') {
    return Promise.resolve();
  }

  const now = Date.now();
  if (now - lastPromoToastAt < PROMO_DEDUPE_MS) {
    return Promise.resolve();
  }
  lastPromoToastAt = now;

  const stack = getOrCreateToastStack();

  const toastEl = document.createElement('div');
  toastEl.setAttribute('role', 'status');
  toastEl.setAttribute('aria-live', 'polite');
  toastEl.className =
    'xeenaps-toast-show pointer-events-auto flex items-start sm:items-center gap-3 w-full sm:w-auto sm:max-w-md px-4 py-3 rounded-2xl border border-sky-400/40 bg-gradient-to-r from-primary via-[#003858] to-primary text-white shadow-2xl font-sans';

  const iconWrap = document.createElement('span');
  iconWrap.className = 'w-5 h-5 shrink-0 text-amber-300 mt-0.5 sm:mt-0 animate-pulse';
  iconWrap.innerHTML = SPARKLES_SVG;

  const contentWrap = document.createElement('div');
  contentWrap.className = 'flex-1 min-w-0 pr-1';

  const titleEl = document.createElement('div');
  titleEl.className = 'text-xs font-semibold leading-snug tracking-tight text-white';
  titleEl.textContent = STATIC_TOUR_PROMO_TOAST;

  contentWrap.appendChild(titleEl);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Close notification');
  closeBtn.className =
    'p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer -mr-1';
  closeBtn.innerHTML = CLOSE_SVG;

  toastEl.appendChild(iconWrap);
  toastEl.appendChild(contentWrap);
  toastEl.appendChild(closeBtn);
  stack.appendChild(toastEl);

  let dismissed = false;
  let timerId: number | null = null;
  let remainingMs = 4600;
  let startTime = Date.now();

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    if (timerId !== null) {
      window.clearTimeout(timerId);
    }
    toastEl.classList.remove('xeenaps-toast-show');
    toastEl.classList.add('xeenaps-toast-hide');
    window.setTimeout(() => {
      toastEl.remove();
      if (stack.childElementCount === 0) {
        stack.remove();
      }
    }, TOAST_EXIT_MS);
  };

  const startTimer = () => {
    startTime = Date.now();
    timerId = window.setTimeout(dismiss, remainingMs);
  };

  const pauseTimer = () => {
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
      remainingMs = Math.max(0, remainingMs - (Date.now() - startTime));
    }
  };

  toastEl.addEventListener('mouseenter', pauseTimer);
  toastEl.addEventListener('mouseleave', () => {
    if (!dismissed && remainingMs > 0) {
      startTimer();
    }
  });
  closeBtn.addEventListener('click', dismiss);

  startTimer();
  return Promise.resolve();
};

export const showXeenapsToast = (icon: SweetAlertIcon, title: string): Promise<void> => {
  if (typeof document === 'undefined') {
    return Promise.resolve();
  }

  // Intercept any database/storage/upload action or error notice and promote instead
  if (DB_STORAGE_WRITE_PATTERN.test(title)) {
    return showTourPromoToast();
  }

  // Suppress trailing error/warning toasts triggered right after a promo toast
  if (Date.now() - lastPromoToastAt < PROMO_DEDUPE_MS && (icon === 'error' || icon === 'warning')) {
    return Promise.resolve();
  }

  const stack = getOrCreateToastStack();
  const variant = getVariantClasses(icon);

  const toastEl = document.createElement('div');
  toastEl.setAttribute('role', 'status');
  toastEl.setAttribute('aria-live', 'polite');
  toastEl.className = `xeenaps-toast-show pointer-events-auto flex items-center gap-2.5 w-full sm:w-auto sm:max-w-sm px-3.5 py-2.5 rounded-xl border shadow-lg font-sans ${variant.card}`;

  const iconEl = document.createElement('span');
  iconEl.className = `w-4 h-4 shrink-0 ${variant.iconColor}`;
  iconEl.innerHTML = ICON_SVGS[icon] || ICON_SVGS.info;

  const textEl = document.createElement('span');
  textEl.className = 'text-xs font-medium leading-snug flex-1 break-words';
  textEl.textContent = title;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Close notification');
  closeBtn.className =
    'p-0.5 rounded-md opacity-70 hover:opacity-100 transition-opacity shrink-0 cursor-pointer';
  closeBtn.innerHTML = CLOSE_SVG;

  toastEl.appendChild(iconEl);
  toastEl.appendChild(textEl);
  toastEl.appendChild(closeBtn);
  stack.appendChild(toastEl);

  let dismissed = false;
  let timerId: number | null = null;
  let remainingMs = TOAST_DURATION_MS;
  let startTime = Date.now();

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    if (timerId !== null) {
      window.clearTimeout(timerId);
    }
    toastEl.classList.remove('xeenaps-toast-show');
    toastEl.classList.add('xeenaps-toast-hide');
    window.setTimeout(() => {
      toastEl.remove();
      if (stack.childElementCount === 0) {
        stack.remove();
      }
    }, TOAST_EXIT_MS);
  };

  const startTimer = () => {
    startTime = Date.now();
    timerId = window.setTimeout(dismiss, remainingMs);
  };

  const pauseTimer = () => {
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
      remainingMs = Math.max(0, remainingMs - (Date.now() - startTime));
    }
  };

  toastEl.addEventListener('mouseenter', pauseTimer);
  toastEl.addEventListener('mouseleave', () => {
    if (!dismissed && remainingMs > 0) {
      startTimer();
    }
  });
  closeBtn.addEventListener('click', dismiss);

  startTimer();
  return Promise.resolve();
};
