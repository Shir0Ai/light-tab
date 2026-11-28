/* Apply the cached theme before first paint to avoid a flash. */
try {
  var cachedTheme = localStorage.getItem('lighttab.theme');
  if (cachedTheme === 'light' || cachedTheme === 'dark' || cachedTheme === 'auto') {
    document.documentElement.dataset.theme = cachedTheme;
  }
} catch (error) {
  /* storage can be unavailable in some private contexts */
}
