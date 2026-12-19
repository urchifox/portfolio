import { isHtmlInputElement, queryElements } from "./utils";

const darkSchemeMedia = matchMedia('(prefers-color-scheme: dark)');
const schemeName = {
  dark: "dark",
  light: "light",
} as const;
type SchemeNameMap = typeof schemeName;
type SchemeNameValue = SchemeNameMap[keyof SchemeNameMap];

const getSystemScheme = (): SchemeNameValue => {
  const darkScheme = darkSchemeMedia.matches;

  return darkScheme ? 'dark' : 'light';
};

const getSavedLocalScheme = () => localStorage.getItem('color-scheme-local');

const getSavedSystemScheme = () => localStorage.getItem('color-scheme-system');

const saveLocalScheme = (scheme: SchemeNameValue) => {
  localStorage.setItem('color-scheme-local', scheme);
};

const saveSystemScheme = (scheme: SchemeNameValue) => {
  localStorage.setItem('color-scheme-system', scheme);
};

const clearLocalScheme = () => {
  localStorage.removeItem('color-scheme-local');
};

const setScheme = (
  scheme: SchemeNameValue,
  lightStyles: HTMLLinkElement[],
  darkStyles: HTMLLinkElement[],
) => {
  const lightMedia = (scheme === 'light') ? 'all' : 'not all';
  const darkMedia = (scheme === 'dark') ? 'all' : 'not all';

  lightStyles.forEach((link) => {
    link.media = lightMedia;
  });

  darkStyles.forEach((link) => {
    link.media = darkMedia;
  });
};

const init = () => {
  const control = document.querySelector<HTMLInputElement>('.scheme-toggle__control');
  if (!control) {return;}

  const lightStyles = queryElements<HTMLLinkElement>('link[rel=stylesheet][media*=prefers-color-scheme][media*=light]');
  const darkStyles = queryElements<HTMLLinkElement>('link[rel=stylesheet][media*=prefers-color-scheme][media*=dark]');

  const onControlClick = (evt: MouseEvent) => {
    if (!isHtmlInputElement(evt.target)) {return;}
    const nextScheme = evt.target.checked ? 'dark' : 'light';
    saveLocalScheme(nextScheme);
    setScheme(nextScheme, lightStyles, darkStyles);
  };

  const savedSystemScheme = getSavedSystemScheme();
  const currentSystemScheme = getSystemScheme();

  if (savedSystemScheme !== currentSystemScheme) {
    saveSystemScheme(currentSystemScheme);
    clearLocalScheme();
  }

  const savedLocalScheme = getSavedLocalScheme();

  const scheme = savedLocalScheme !==null && Object.keys(schemeName).includes(savedLocalScheme) ?
    savedLocalScheme as SchemeNameValue :
    currentSystemScheme

  setScheme(scheme, lightStyles, darkStyles);
  control.checked = (savedLocalScheme ?? currentSystemScheme) === 'dark';
  control.addEventListener('click', onControlClick);
};


export {init};
