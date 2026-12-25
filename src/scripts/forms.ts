/**
 * Formularios progresivos de IASD El Dorado.
 *
 * - En producción (Netlify): envía con fetch a `/` en formato urlencoded, que
 *   Netlify Forms captura e incluye en las notificaciones configuradas.
 * - En localhost / 127.0.0.1 / file: funciona en modo demostración: valida,
 *   simula el envío y guarda una copia en localStorage (nunca en un servidor).
 *
 * Los formularios tienen `action="/gracias"` como respaldo sin JavaScript.
 */
type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const DEMO_STORAGE_KEY = 'iasd-eldorado-demo-submissions';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s().-]{6,23}$/;

function isDemoMode(): boolean {
  const host = window.location.hostname;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '[::1]' ||
    window.location.protocol === 'file:'
  );
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function todayISO(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function formatVisitDate(value: string): string {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return '';

  const formatted = new Intl.DateTimeFormat('es-EC', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/** Llena el selector de fecha con los próximos sábados (día de culto). */
function populateVisitDates(root: ParentNode): void {
  root
    .querySelectorAll<HTMLSelectElement>('select[data-visit-dates]')
    .forEach((select) => {
      if (select.dataset.ready) return;
      select.dataset.ready = 'true';
      const formatter = new Intl.DateTimeFormat('es-EC', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      });
      const date = new Date();
      date.setHours(12, 0, 0, 0);
      date.setDate(date.getDate() + ((6 - date.getDay() + 7) % 7));
      for (let i = 0; i < 8; i++) {
        const iso = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
          .toISOString()
          .slice(0, 10);
        const text = formatter.format(date);
        const label = text.charAt(0).toUpperCase() + text.slice(1);
        const option = document.createElement('option');
        option.value = iso;
        option.textContent =
          i === 0 ? (iso === todayISO() ? `Hoy · ${label}` : `Este ${text}`) : label;
        select.append(option);
        date.setDate(date.getDate() + 7);
      }
    });
}

function getFields(form: HTMLFormElement): FieldElement[] {
  return Array.from(form.querySelectorAll<FieldElement>('[data-field]'));
}

function validateField(field: FieldElement): string {
  const rule = field.dataset.validate ?? '';
  if (!rule) return '';

  if (field instanceof HTMLInputElement && field.type === 'checkbox') {
    return rule === 'consent' && !field.checked
      ? 'Marca esta casilla para poder continuar.'
      : '';
  }

  const value = field.value.trim();

  if (rule === 'tel') {
    if (!value) return '';
    const digits = value.replace(/\D/g, '');
    if (!PHONE_PATTERN.test(value) || digits.length < 7) {
      return 'Escribe un número de teléfono válido (mínimo 7 dígitos).';
    }
    return '';
  }

  if (rule === 'monto') {
    if (!value) return '';
    const normalized = value.replace(/\s/g, '').replace(',', '.');
    const amount = Number(normalized);
    if (!Number.isFinite(amount) || amount <= 0) {
      return 'Escribe un monto mayor a 0 o deja el campo vacío.';
    }
    if (amount > 1_000_000) {
      return 'Si el monto supera $1.000.000, escríbenos directamente.';
    }
    return '';
  }

  if (rule === 'fecha') {
    if (!value) return '';
    const chosen = new Date(`${value}T12:00:00`);
    if (Number.isNaN(chosen.getTime())) return 'Elige una fecha válida.';
    if (value < todayISO()) return 'Elige una fecha a partir de hoy.';
    return '';
  }

  if (!value) return 'Este campo es obligatorio.';

  if (rule === 'nombre') {
    if (value.length < 2) return 'Escribe tu nombre (mínimo 2 caracteres).';
    if (value.length > 80) return 'El nombre es demasiado largo.';
  }

  if (rule === 'email') {
    if (value.length > 120) return 'El correo es demasiado largo.';
    if (!EMAIL_PATTERN.test(value)) {
      return 'Escribe un correo válido, por ejemplo nombre@correo.com.';
    }
  }

  if (rule === 'mensaje' && value.length < 5) {
    return 'Cuéntanos un poco más (mínimo 5 caracteres).';
  }

  return '';
}

function setFieldError(field: FieldElement, message: string): void {
  const errorEl = document.getElementById(`${field.id}-error`);

  if (message) {
    field.setAttribute('aria-invalid', 'true');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
  } else {
    field.removeAttribute('aria-invalid');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }
}

function showAlert(form: HTMLFormElement, message: string): void {
  const alert = form.querySelector<HTMLElement>('[data-form-alert]');
  if (!alert) return;
  alert.textContent = message;
  alert.hidden = !message;
}

function validateForm(form: HTMLFormElement): FieldElement[] {
  const invalidFields: FieldElement[] = [];

  for (const field of getFields(form)) {
    const message = validateField(field);
    setFieldError(field, message);
    if (message) invalidFields.push(field);
  }

  return invalidFields;
}

function setSubmitting(form: HTMLFormElement, submitting: boolean): void {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!button) return;

  const label = button.querySelector<HTMLElement>('[data-submit-label]');
  const icon = button.querySelector<HTMLElement>('[data-submit-icon]');
  const spinner = button.querySelector<HTMLElement>('[data-submit-spinner]');

  if (label) {
    if (!button.dataset.label) button.dataset.label = label.textContent ?? '';
    label.textContent = submitting ? 'Enviando…' : (button.dataset.label ?? '');
  }

  if (icon) icon.hidden = submitting;
  if (spinner) spinner.hidden = !submitting;

  button.disabled = submitting;
  form.setAttribute('aria-busy', String(submitting));
}

function formDataToRecord(formData: FormData): Record<string, string> {
  const record: Record<string, string> = {};

  formData.forEach((value, key) => {
    if (typeof value !== 'string' || key === 'bot-field') return;
    record[key] = record[key] ? `${record[key]}, ${value}` : value;
  });

  return record;
}

function saveDemoSubmission(entry: {
  form: string;
  data: Record<string, string>;
  date: string;
}): void {
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(parsed) ? parsed : [];
    list.unshift(entry);
    window.localStorage.setItem(
      DEMO_STORAGE_KEY,
      JSON.stringify(list.slice(0, 25))
    );
  } catch (error) {
    console.warn('No se pudo guardar la demostración local.', error);
  }
}

function showSuccess(form: HTMLFormElement, data: Record<string, string>): void {
  const root = form.closest<HTMLElement>('[data-form-root]');
  const success = root?.querySelector<HTMLElement>('[data-form-success]');
  if (!root || !success) return;

  const formName = form.dataset.form ?? '';
  const firstName = (data.nombre ?? '').trim().split(/\s+/)[0] || 'amigo';

  success
    .querySelectorAll<HTMLElement>('[data-success-name]')
    .forEach((element) => {
      element.textContent = firstName;
    });

  if (formName === 'plan-visita') {
    const dateWrap = success.querySelector<HTMLElement>(
      '[data-success-date-wrap]'
    );
    const dateEl = success.querySelector<HTMLElement>('[data-success-date]');
    const formatted = data.fecha_preferida
      ? formatVisitDate(data.fecha_preferida)
      : '';
    if (dateEl) dateEl.textContent = formatted;
    if (dateWrap) dateWrap.hidden = !formatted;
  }

  if (formName === 'compromiso-donacion') {
    const fundSelect = form.querySelector<HTMLSelectElement>(
      'select[name="fondo"]'
    );
    const frequencySelect = form.querySelector<HTMLSelectElement>(
      'select[name="frecuencia"]'
    );
    const fundEl = success.querySelector<HTMLElement>('[data-success-fund]');
    const frequencyEl = success.querySelector<HTMLElement>(
      '[data-success-frequency]'
    );

    const fundLabel =
      fundSelect?.selectedOptions[0]?.textContent?.trim() ||
      'nuestros ministerios';
    const frequencyLabel =
      frequencySelect?.selectedOptions[0]?.textContent?.trim() ||
      'según tu preferencia';

    if (fundEl) fundEl.textContent = fundLabel;
    if (frequencyEl) frequencyEl.textContent = frequencyLabel.toLowerCase();
  }

  const demoNote = success.querySelector<HTMLElement>('[data-demo-note]');
  if (demoNote) demoNote.hidden = !isDemoMode();

  form.hidden = true;
  success.hidden = false;

  const live = root.querySelector<HTMLElement>('[data-form-live]');
  if (live) live.textContent = 'Formulario enviado correctamente.';

  success.focus({ preventScroll: true });
  success.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'center'
  });
}

function applyPrefill(form: HTMLFormElement, params: URLSearchParams): void {
  const formName = form.dataset.form ?? '';

  if (formName === 'contacto') {
    const motivo = params.get('motivo');
    const motivoSelect = form.querySelector<HTMLSelectElement>(
      'select[name="motivo"]'
    );
    if (
      motivo &&
      motivoSelect &&
      Array.from(motivoSelect.options).some((option) => option.value === motivo)
    ) {
      motivoSelect.value = motivo;
    }

    const programa = params.get('programa')?.trim();
    if (programa) {
      const hidden = form.querySelector<HTMLInputElement>(
        'input[name="programa"]'
      );
      if (hidden) hidden.value = programa;

      const mensaje = form.querySelector<HTMLTextAreaElement>(
        'textarea[name="mensaje"]'
      );
      if (mensaje && !mensaje.value) {
        mensaje.value = `Hola, me gustaría recibir información sobre «${programa}».`;
      }
    }
  }

  if (formName === 'compromiso-donacion') {
    const tipo = params.get('tipo');
    const fundSelect = form.querySelector<HTMLSelectElement>(
      'select[name="fondo"]'
    );
    if (
      tipo &&
      fundSelect &&
      Array.from(fundSelect.options).some((option) => option.value === tipo)
    ) {
      fundSelect.value = tipo;
    }
  }
}

function setupForm(form: HTMLFormElement, params: URLSearchParams): void {
  const root = form.closest<HTMLElement>('[data-form-root]');
  if (!root) return;

  // Región viva persistente (fuera del formulario, que se oculta al enviar).
  const live = document.createElement('p');
  live.className = 'sr-only';
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  live.dataset.formLive = '';
  root.appendChild(live);

  const fields = getFields(form);
  applyPrefill(form, params);

  const validateOnBlur = (field: FieldElement): void => {
    const isCheckbox =
      field instanceof HTMLInputElement && field.type === 'checkbox';
    const shouldValidate =
      form.dataset.attempted === 'true' ||
      (!isCheckbox && field.value.trim() !== '');

    if (shouldValidate) {
      setFieldError(field, validateField(field));
    }
  };

  // Un error que aparece al salir de un campo empuja el contenido hacia abajo.
  // Si eso ocurre entre pointerdown y click (por ejemplo, al marcar la casilla
  // de consentimiento justo después de escribir un monto inválido), el clic se
  // pierde. Por eso, si hay un puntero pulsado, la validación al salir se aplaza
  // hasta el evento click, cuando el destino ya está decidido.
  let pointerHeld = false;
  let pendingBlur: FieldElement | null = null;

  const flushPendingBlur = (): void => {
    if (!pendingBlur) return;
    const field = pendingBlur;
    pendingBlur = null;
    if (!form.hidden) validateOnBlur(field);
  };

  form.addEventListener(
    'pointerdown',
    () => {
      pointerHeld = true;
    },
    true
  );
  window.addEventListener(
    'pointerup',
    () => {
      pointerHeld = false;
    },
    true
  );
  window.addEventListener(
    'pointercancel',
    () => {
      pointerHeld = false;
      pendingBlur = null;
    },
    true
  );
  window.addEventListener(
    'click',
    () => {
      pointerHeld = false;
      flushPendingBlur();
    },
    true
  );
  window.addEventListener('blur', () => {
    pointerHeld = false;
    pendingBlur = null;
  });

  for (const field of fields) {
    if (field.dataset.validate === 'fecha') {
      field.setAttribute('min', todayISO());
    }

    field.addEventListener('blur', () => {
      if (pointerHeld) {
        pendingBlur = field;
        return;
      }
      validateOnBlur(field);
    });

    const onUpdate = (): void => {
      if (
        form.dataset.attempted === 'true' ||
        field.getAttribute('aria-invalid') === 'true'
      ) {
        setFieldError(field, validateField(field));
      }
      if (
        form.dataset.attempted === 'true' &&
        !form.querySelector('[aria-invalid="true"]')
      ) {
        showAlert(form, '');
        live.textContent = '';
      }
    };

    field.addEventListener('input', onUpdate);
    field.addEventListener('change', onUpdate);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (form.getAttribute('aria-busy') === 'true') return;

    const honeypot = form.querySelector<HTMLInputElement>(
      'input[name="bot-field"]'
    );
    if (honeypot && honeypot.value.trim() !== '') {
      // Los bots reciben una confirmación silenciosa; no se envía nada.
      showSuccess(form, {});
      return;
    }

    form.dataset.attempted = 'true';
    const invalidFields = validateForm(form);

    if (invalidFields.length > 0) {
      const count = invalidFields.length;
      showAlert(
        form,
        count === 1
          ? 'Hay un campo por revisar. Corrige el dato marcado e inténtalo de nuevo.'
          : `Hay ${count} campos por revisar. Corrige los datos marcados e inténtalo de nuevo.`
      );
      live.textContent =
        count === 1
          ? 'Hay un campo por revisar.'
          : `Hay ${count} campos por revisar.`;
      invalidFields[0]?.focus();
      return;
    }

    showAlert(form, '');
    setSubmitting(form, true);

    const formData = new FormData(form);
    const record = formDataToRecord(formData);
    const formName = form.dataset.form ?? 'formulario';

    try {
      if (isDemoMode()) {
        await wait(650);
        saveDemoSubmission({
          form: formName,
          data: record,
          date: new Date().toISOString()
        });
      } else {
        const body = new URLSearchParams();
        formData.forEach((value, key) => {
          if (typeof value === 'string') body.append(key, value);
        });

        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString()
        });

        if (!response.ok) {
          throw new Error(`Respuesta HTTP ${response.status}`);
        }
      }

      showSuccess(form, record);
    } catch (error) {
      console.error('No se pudo enviar el formulario:', error);
      showAlert(
        form,
        'No pudimos enviar tu mensaje en este momento. Revisa tu conexión e inténtalo otra vez; tus datos siguen aquí.'
      );
      live.textContent = 'No se pudo enviar el formulario.';
    } finally {
      setSubmitting(form, false);
    }
  });

  root
    .querySelectorAll<HTMLButtonElement>('[data-form-reset]')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const success = root.querySelector<HTMLElement>('[data-form-success]');
        if (success) success.hidden = true;
        form.hidden = false;
        form.reset();
        form.dataset.attempted = 'false';
        for (const field of getFields(form)) setFieldError(field, '');
        showAlert(form, '');
        live.textContent = '';

        const firstField = getFields(form)[0];
        firstField?.focus({ preventScroll: true });
        form.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start'
        });
      });
    });
}

export function initForms(): void {
  const forms = Array.from(
    document.querySelectorAll<HTMLFormElement>('form[data-form]')
  );
  if (forms.length === 0) return;

  const params = new URLSearchParams(window.location.search);
  for (const form of forms) {
    // initForms() puede ejecutarse dos veces (auto-inicio del módulo y llamada
    // explícita desde la página); cada formulario se prepara una sola vez.
    if (form.dataset.formReady === 'true') continue;
    form.dataset.formReady = 'true';
    populateVisitDates(form);
    setupForm(form, params);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initForms, { once: true });
} else {
  initForms();
}
