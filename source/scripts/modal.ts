import { isHtmlDialogElement, isHtmlElement, queryElement, queryElements } from './utils';

const markLoaded = (img: HTMLImageElement) => {
  const wrapper = img.closest('.modal__picture-wrapper');
  if (!isHtmlElement(wrapper)) {
    return;
  }

  wrapper.parentNode?.querySelector('.modal__spinner')?.remove();
  wrapper.classList.add('modal__picture-wrapper--loaded');
};

const onControlClick = (evt: MouseEvent, modalsMap: Map<Element, HTMLElement>) => {
  if (!isHtmlElement(evt.target)) {
    return;
  }
  const control = evt.target.closest('[data-modal-id]');
  if (!control) {
    return;
  }
  const modal = modalsMap.get(control);
  if (!modal) {
    return;
  }
  evt.preventDefault();
  if (isHtmlDialogElement(modal)) {
    modal.showModal();
  }
};

const onCloseClick = (evt: MouseEvent) => {
  evt.stopPropagation();
  if (!isHtmlElement(evt.target)) {
    return;
  }
  const modal = evt.target.closest('.modal');
  if (isHtmlDialogElement(modal)) {
    modal.close();
  }
};

const onBackdropClick = (evt: MouseEvent) => {
  const modal = evt.currentTarget;

  if (evt.target === modal && isHtmlDialogElement(modal)) {
    modal.close();
  }
};

const init = () => {
  const controls = queryElements('[data-modal-id]');
  if (controls.length === 0) {
    return;
  }

  const modalsMap = new Map<Element, HTMLElement>();

  controls.forEach((control) => {
    const modal = queryElement(`#${control.dataset.modalId}`);
    const img = queryElement<HTMLImageElement>('.modal__picture', modal);

    modalsMap.set(control, modal);
    control.addEventListener('click', (evt) => onControlClick(evt, modalsMap));
    modal.addEventListener('click', onBackdropClick);
    queryElement('.modal__button', modal).addEventListener('click', onCloseClick);

    if (img.complete && img.naturalWidth > 0) {
      markLoaded(img);
    } else {
      img.addEventListener('load', () => markLoaded(img), { once: true });
    }
  });
};

export {init};
