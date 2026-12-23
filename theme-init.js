/* Apply the cached theme and accent palette before first paint to avoid a flash. */
try {
  var cachedTheme = localStorage.getItem('lighttab.theme');
  if (cachedTheme === 'light' || cachedTheme === 'dark' || cachedTheme === 'auto') {
    document.documentElement.dataset.theme = cachedTheme;
  }
  var cachedPalette = localStorage.getItem('lighttab.palette');
  if (cachedPalette === 'gemini' || cachedPalette === 'deepseek' || cachedPalette === 'claude' || cachedPalette === 'gpt') {
    document.documentElement.dataset.palette = cachedPalette;
  } else {
    document.documentElement.dataset.palette = 'gemini';
  }
} catch (error) {
  /* storage can be unavailable in some private contexts */
}
