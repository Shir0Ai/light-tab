(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const ENGINES = [
    { id: 'bing', name: '必应', color: '#0b7fbe', url: 'https://www.bing.com/search?q=%s' },
    { id: 'baidu', name: '百度', color: '#2b4bff', url: 'https://www.baidu.com/s?wd=%s' },
    { id: 'google', name: 'Google', color: '#ea4335', url: 'https://www.google.com/search?q=%s' },
    { id: 'zhihu', name: '知乎', color: '#0f6bff', url: 'https://www.zhihu.com/search?type=content&q=%s' },
    { id: 'bilibili', name: '哔哩哔哩', color: '#fb7299', url: 'https://search.bilibili.com/all?keyword=%s' },
    { id: 'github', name: 'GitHub', color: '#57606a', url: 'https://github.com/search?q=%s' }
  ];

  const DEFAULT_LINKS = [
    { title: '百度', url: 'https://www.baidu.com/' },
    { title: '哔哩哔哩', url: 'https://www.bilibili.com/' },
    { title: '知乎', url: 'https://www.zhihu.com/' },
    { title: 'GitHub', url: 'https://github.com/' },
    { title: '小红书', url: 'https://www.xiaohongshu.com/' },
    { title: '少数派', url: 'https://sspai.com/' }
  ];

  const DEFAULT_SETTINGS = {
    theme: 'auto',
    palette: 'gemini',
    engine: 'bing',
    clockAlign: 'left',
    showSeconds: true,
    quoteOnline: true,
    openInNewTab: false,
    weatherEnabled: true,
    weatherCity: '',
    wallpaperSource: 'none',
    wallpaperUrl: '',
    wallpaperName: '',
    wallpaperBlur: 0,
    wallpaperMask: 24,
    wallpaperTone: 'auto',
    wallpaperBingDate: '',
    wallpaperBingUrl: '',
    wallpaperBingTitle: '',
    wallpaperAnimeDate: '',
    wallpaperAnimeUrl: ''
  };
  const THEMES = ['auto', 'light', 'dark'];
  const PALETTES = ['gemini', 'deepseek', 'claude', 'gpt'];
  const CLOCK_ALIGNS = ['left', 'center'];
  const GITHUB_RELEASES_API = 'https://api.github.com/repos/Shir0Ai/light-tab/releases/latest';
  const GITHUB_RELEASES_PAGE = 'https://github.com/Shir0Ai/light-tab/releases';
  const APP_VERSION_FALLBACK = '1.5.4';
  const WALLPAPER_SOURCES = ['none', 'upload', 'url', 'bing', 'anime'];
  const WALLPAPER_TONES = ['auto', 'dark', 'light'];
  const WALLPAPER_MAX_SIDE = 2560;
  const WALLPAPER_MAX_PIXELS = 2560 * 1440;
  const WALLPAPER_MAX_BYTES = 20 * 1024 * 1024;
  const WALLPAPER_DB = 'lighttab-assets';
  const ASSETS_DB_VERSION = 2;
  const WALLPAPER_STORE = 'wallpapers';
  const WALLPAPER_KEY = 'current';
  const ICON_STORE = 'icons';
  const ICON_CACHE_TTL = 30 * 24 * 60 * 60 * 1000;
  const ICON_CACHE_VERSION = 1;
  const ICON_FETCH_TIMEOUT = 5000;
  const BING_DAILY_ENDPOINT = 'https://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1&mkt=zh-CN';
  const ANIME_DAILY_ENDPOINTS = [
    'https://t.alcy.cc/pc?json',
    'https://www.loliapi.com/acg/pc/?type=url'
  ];

  // Common sites mapped to Simple Icons slugs + brand colors for crisp vector app icons
  const BRAND_ICONS = {
    'baidu.com': { slug: 'baidu', color: '#2932e1' },
    'bilibili.com': { slug: 'bilibili', color: '#00a1d6' },
    'zhihu.com': { slug: 'zhihu', color: '#0066ff' },
    'xiaohongshu.com': { slug: 'xiaohongshu', color: '#ff2442' },
    'weibo.com': { slug: 'sinaweibo', color: '#e6162d' },
    'douban.com': { slug: 'douban', color: '#007722' },
    'taobao.com': { slug: 'taobao', color: '#ff5000' },
    'tmall.com': { slug: 'taobao', color: '#ff0036' },
    'douyin.com': { slug: 'tiktok', color: '#161823' },
    'tiktok.com': { slug: 'tiktok', color: '#161823' },
    'wechat.com': { slug: 'wechat', color: '#07c160' },
    'weixin.qq.com': { slug: 'wechat', color: '#07c160' },
    'qq.com': { slug: 'tencentqq', color: '#12b7f5' },
    'juejin.cn': { slug: 'juejin', color: '#1e80ff' },
    'csdn.net': { slug: 'csdn', color: '#fc5531' },
    'gitee.com': { slug: 'gitee', color: '#c71d23' },
    'music.163.com': { slug: 'neteasecloudmusic', color: '#dd001b' },
    'aliyun.com': { slug: 'alibabacloud', color: '#ff6a00' },
    'mi.com': { slug: 'xiaomi', color: '#ff6900' },
    'oppo.com': { slug: 'oppo', color: '#1b8b53' },
    'yuque.com': { slug: 'yuque', color: '#00b96b' },
    'feishu.cn': { slug: 'lark', color: '#3370ff' },
    'github.com': { slug: 'github', color: '#181717' },
    'gitlab.com': { slug: 'gitlab', color: '#fc6d26' },
    'google.com': { slug: 'google', color: '#4285f4' },
    'mail.google.com': { slug: 'gmail', color: '#ea4335' },
    'drive.google.com': { slug: 'googledrive', color: '#1a73e8' },
    'gemini.google.com': { slug: 'googlegemini', color: '#4285f4' },
    'youtube.com': { slug: 'youtube', color: '#ff0000' },
    'x.com': { slug: 'x', color: '#14171a' },
    'twitter.com': { slug: 'x', color: '#14171a' },
    'reddit.com': { slug: 'reddit', color: '#ff4500' },
    'notion.so': { slug: 'notion', color: '#191919' },
    'notion.site': { slug: 'notion', color: '#191919' },
    'figma.com': { slug: 'figma', color: '#a259ff' },
    'openai.com': { slug: 'openai', color: '#10a37f' },
    'chatgpt.com': { slug: 'openai', color: '#10a37f' },
    'claude.ai': { slug: 'anthropic', color: '#d97757' },
    'vercel.com': { slug: 'vercel', color: '#111111' },
    'cloudflare.com': { slug: 'cloudflare', color: '#f38020' },
    'docker.com': { slug: 'docker', color: '#2496ed' },
    'npmjs.com': { slug: 'npm', color: '#cb3837' },
    'developer.mozilla.org': { slug: 'mdnwebdocs', color: '#1b1b1b' },
    'stackoverflow.com': { slug: 'stackoverflow', color: '#f58025' },
    'wikipedia.org': { slug: 'wikipedia', color: '#333333' },
    'steampowered.com': { slug: 'steam', color: '#1b2838' },
    'discord.com': { slug: 'discord', color: '#5865f2' },
    'telegram.org': { slug: 'telegram', color: '#26a5e4' },
    'spotify.com': { slug: 'spotify', color: '#1db954' },
    'apple.com': { slug: 'apple', color: '#1d1d1f' },
    'microsoft.com': { slug: 'microsoft', color: '#0078d4' },
    'bing.com': { slug: 'microsoftbing', color: '#008373' },
    'linkedin.com': { slug: 'linkedin', color: '#0a66c2' },
    'twitch.tv': { slug: 'twitch', color: '#9146ff' },
    'pinterest.com': { slug: 'pinterest', color: '#bd081c' },
    'netflix.com': { slug: 'netflix', color: '#e50914' },
    'amazon.com': { slug: 'amazon', color: '#ff9900' },
    'linear.app': { slug: 'linear', color: '#5e6ad2' },
    'supabase.com': { slug: 'supabase', color: '#3ecf8e' },
    'huggingface.co': { slug: 'huggingface', color: '#ff9d00' }
  };
  const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

  const WEATHER_LABELS = {
    0: '晴',
    1: '晴间多云',
    2: '多云',
    3: '阴',
    45: '雾',
    48: '雾凇',
    51: '毛毛雨',
    53: '毛毛雨',
    55: '毛毛雨',
    56: '冻雨',
    57: '冻雨',
    61: '小雨',
    63: '中雨',
    65: '大雨',
    66: '冻雨',
    67: '冻雨',
    71: '小雪',
    73: '中雪',
    75: '大雪',
    77: '雪粒',
    80: '阵雨',
    81: '阵雨',
    82: '强阵雨',
    85: '阵雪',
    86: '阵雪',
    95: '雷阵雨',
    96: '雷阵雨',
    99: '雷暴'
  };

  const GREETINGS = {
    dawn: ['早上好，新的一天', '早安，慢慢来就好', '早上好，今天也值得期待'],
    morning: ['上午好，专注一会儿', '上午好，先做最重要的事', '上午好，保持自己的节奏'],
    noon: ['中午好，记得吃饭', '中午好，歇一会儿再继续', '中午好，给下午留点力气'],
    afternoon: ['下午好，继续向前', '下午好，喝口水再出发', '下午好，离目标又近一点'],
    evening: ['晚上好，今天辛苦了', '晚上好，放松一下', '晚上好，把时间还给自己'],
    night: ['夜深了，早点休息', '夜深了，别熬太久', '夜深了，世界安静下来']
  };

  const QUOTES = [
    { text: '山重水复疑无路，柳暗花明又一村。', from: '陆游《游山西村》' },
    { text: '长风破浪会有时，直挂云帆济沧海。', from: '李白《行路难》' },
    { text: '会当凌绝顶，一览众山小。', from: '杜甫《望岳》' },
    { text: '欲穷千里目，更上一层楼。', from: '王之涣《登鹳雀楼》' },
    { text: '沉舟侧畔千帆过，病树前头万木春。', from: '刘禹锡《酬乐天扬州初逢席上见赠》' },
    { text: '千淘万漉虽辛苦，吹尽狂沙始到金。', from: '刘禹锡《浪淘沙》' },
    { text: '不经一番寒彻骨，怎得梅花扑鼻香。', from: '黄檗禅师《上堂开示颂》' },
    { text: '纸上得来终觉浅，绝知此事要躬行。', from: '陆游《冬夜读书示子聿》' },
    { text: '问渠那得清如许？为有源头活水来。', from: '朱熹《观书有感》' },
    { text: '不畏浮云遮望眼，自缘身在最高层。', from: '王安石《登飞来峰》' },
    { text: '天生我材必有用，千金散尽还复来。', from: '李白《将进酒》' },
    { text: '莫愁前路无知己，天下谁人不识君。', from: '高适《别董大》' },
    { text: '海内存知己，天涯若比邻。', from: '王勃《送杜少府之任蜀州》' },
    { text: '但愿人长久，千里共婵娟。', from: '苏轼《水调歌头》' },
    { text: '竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生。', from: '苏轼《定风波》' },
    { text: '回首向来萧瑟处，归去，也无风雨也无晴。', from: '苏轼《定风波》' },
    { text: '此心安处是吾乡。', from: '苏轼《定风波》' },
    { text: '人间有味是清欢。', from: '苏轼《浣溪沙》' },
    { text: '人生如逆旅，我亦是行人。', from: '苏轼《临江仙》' },
    { text: '落红不是无情物，化作春泥更护花。', from: '龚自珍《己亥杂诗》' },
    { text: '采菊东篱下，悠然见南山。', from: '陶渊明《饮酒》' },
    { text: '盛年不重来，一日难再晨。及时当勉励，岁月不待人。', from: '陶渊明《杂诗》' },
    { text: '行到水穷处，坐看云起时。', from: '王维《终南别业》' },
    { text: '明月松间照，清泉石上流。', from: '王维《山居秋暝》' },
    { text: '大漠孤烟直，长河落日圆。', from: '王维《使至塞上》' },
    { text: '江流天地外，山色有无中。', from: '王维《汉江临泛》' },
    { text: '春江潮水连海平，海上明月共潮生。', from: '张若虚《春江花月夜》' },
    { text: '人生代代无穷已，江月年年望相似。', from: '张若虚《春江花月夜》' },
    { text: '路漫漫其修远兮，吾将上下而求索。', from: '屈原《离骚》' },
    { text: '亦余心之所善兮，虽九死其犹未悔。', from: '屈原《离骚》' },
    { text: '天行健，君子以自强不息。', from: '《周易》' },
    { text: '地势坤，君子以厚德载物。', from: '《周易》' },
    { text: '士不可以不弘毅，任重而道远。', from: '《论语·泰伯》' },
    { text: '知之者不如好之者，好之者不如乐之者。', from: '《论语·雍也》' },
    { text: '三人行，必有我师焉。', from: '《论语·述而》' },
    { text: '千里之行，始于足下。', from: '《道德经》' },
    { text: '上善若水，水善利万物而不争。', from: '《道德经》' },
    { text: '知人者智，自知者明。', from: '《道德经》' },
    { text: '祸兮福之所倚，福兮祸之所伏。', from: '《道德经》' },
    { text: '博学之，审问之，慎思之，明辨之，笃行之。', from: '《礼记·中庸》' },
    { text: '凡事豫则立，不豫则废。', from: '《礼记·中庸》' },
    { text: '不积跬步，无以至千里；不积小流，无以成江海。', from: '荀子《劝学》' },
    { text: '锲而不舍，金石可镂。', from: '荀子《劝学》' },
    { text: '青，取之于蓝，而青于蓝。', from: '荀子《劝学》' },
    { text: '道虽迩，不行不至；事虽小，不为不成。', from: '荀子《修身》' },
    { text: '生于忧患，死于安乐。', from: '《孟子·告子下》' },
    { text: '穷则独善其身，达则兼善天下。', from: '《孟子·尽心上》' },
    { text: '先天下之忧而忧，后天下之乐而乐。', from: '范仲淹《岳阳楼记》' },
    { text: '不以物喜，不以己悲。', from: '范仲淹《岳阳楼记》' },
    { text: '醉翁之意不在酒，在乎山水之间也。', from: '欧阳修《醉翁亭记》' },
    { text: '业精于勤，荒于嬉；行成于思，毁于随。', from: '韩愈《进学解》' },
    { text: '读书破万卷，下笔如有神。', from: '杜甫《奉赠韦左丞丈二十二韵》' },
    { text: '黑发不知勤学早，白首方悔读书迟。', from: '颜真卿《劝学》' },
    { text: '少年易老学难成，一寸光阴不可轻。', from: '朱熹《偶成》' },
    { text: '宝剑锋从磨砺出，梅花香自苦寒来。', from: '《警世贤文》' },
    { text: '春风得意马蹄疾，一日看尽长安花。', from: '孟郊《登科后》' },
    { text: '晴空一鹤排云上，便引诗情到碧霄。', from: '刘禹锡《秋词》' },
    { text: '自古逢秋悲寂寥，我言秋日胜春朝。', from: '刘禹锡《秋词》' },
    { text: '停车坐爱枫林晚，霜叶红于二月花。', from: '杜牧《山行》' },
    { text: '天街小雨润如酥，草色遥看近却无。', from: '韩愈《早春呈水部张十八员外》' },
    { text: '等闲识得东风面，万紫千红总是春。', from: '朱熹《春日》' },
    { text: '沾衣欲湿杏花雨，吹面不寒杨柳风。', from: '志南《绝句》' },
    { text: '春眠不觉晓，处处闻啼鸟。', from: '孟浩然《春晓》' },
    { text: '野旷天低树，江清月近人。', from: '孟浩然《宿建德江》' },
    { text: '潮平两岸阔，风正一帆悬。', from: '王湾《次北固山下》' },
    { text: '众里寻他千百度，蓦然回首，那人却在，灯火阑珊处。', from: '辛弃疾《青玉案·元夕》' },
    { text: '稻花香里说丰年，听取蛙声一片。', from: '辛弃疾《西江月》' },
    { text: '知否，知否？应是绿肥红瘦。', from: '李清照《如梦令》' },
    { text: '人生若只如初见，何事秋风悲画扇。', from: '纳兰性德《木兰花》' },
    { text: '海纳百川，有容乃大；壁立千仞，无欲则刚。', from: '林则徐' },
    { text: '为天地立心，为生民立命，为往圣继绝学，为万世开太平。', from: '张载' },
    { text: '黑夜给了我黑色的眼睛，我却用它寻找光明。', from: '顾城《一代人》' },
    { text: '你站在桥上看风景，看风景的人在楼上看你。', from: '卞之琳《断章》' },
    { text: '面朝大海，春暖花开。', from: '海子' },
    { text: '既然选择了远方，便只顾风雨兼程。', from: '汪国真《热爱生命》' },
    { text: '世界以痛吻我，要我报之以歌。', from: '泰戈尔《飞鸟集》' },
    { text: '天空没有留下翅膀的痕迹，但我已飞过。', from: '泰戈尔《飞鸟集》' },
    { text: '凡是过往，皆为序章。', from: '莎士比亚《暴风雨》' },
    { text: '星光不问赶路人，时光不负有心人。', from: '现代格言' },
    { text: '心之所向，素履以往；生如逆旅，一苇以航。', from: '七堇年' },
    { text: '不乱于心，不困于情，不畏将来，不念过往。', from: '丰子恺' },
    { text: '满地都是六便士，他却抬头看见了月亮。', from: '毛姆《月亮与六便士》' },
    { text: '一川烟草，满城风絮，梅子黄时雨。', from: '贺铸《青玉案》' },
    { text: '衣带渐宽终不悔，为伊消得人憔悴。', from: '柳永《蝶恋花》' }
  ];

  const LOCATION_CACHE_VERSION = 2;

  const canStorage = typeof chrome !== 'undefined' && !!chrome.storage && !!chrome.storage.local;
  const canFavicon = typeof chrome !== 'undefined' && !!chrome.runtime && !!chrome.runtime.id;

  const state = {
    settings: { ...DEFAULT_SETTINGS },
    links: [],
    editing: false,
    drawerOpen: false,
    engineMenuOpen: false,
    editingId: null,
    modalOpener: null,
    justDragged: false,
    pageIndex: 0,
    perPage: 12,
    pages: 1,
    importGroups: [],
    importMap: new Map(),
    importOpener: null,
    importRequesting: false,
    greetingKey: '',
    greetingSeed: Math.floor(Math.random() * 997),
    dateKey: 0,
    quote: null,
    quoteStep: 0,
    quoteTouched: false,
    wallpaperBusy: false,
    wallpaperObjectUrl: '',
    wallpaperShownUrl: '',
    wallpaperLoadToken: 0
  };

  let els = {};
  let clockTimer = null;
  let toastTimer = null;
  let toastAction = null;
  let enteringTimer = null;
  let resizeTimer = null;
  let scrollTimer = null;
  let pageObserver = null;

  const iconCache = new Map();
  const iconPromises = new Map();

  /* ---------- storage ---------- */

  function storageGet(key) {
    return new Promise((resolve) => {
      if (canStorage) {
        try {
          chrome.storage.local.get({ [key]: null }, (result) => {
            resolve(result && Object.prototype.hasOwnProperty.call(result, key) ? result[key] : null);
          });
        } catch (error) {
          resolve(null);
        }
        return;
      }
      try {
        const raw = localStorage.getItem('lighttab.' + key);
        resolve(raw ? JSON.parse(raw) : null);
      } catch (error) {
        resolve(null);
      }
    });
  }

  function storageSet(key, value) {
    return new Promise((resolve) => {
      if (canStorage) {
        try {
          chrome.storage.local.set({ [key]: value }, () => resolve());
        } catch (error) {
          resolve();
        }
        return;
      }
      try {
        localStorage.setItem('lighttab.' + key, JSON.stringify(value));
      } catch (error) {
        /* ignore quota / disabled storage */
      }
      resolve();
    });
  }

  function storageRemove(key) {
    return new Promise((resolve) => {
      if (canStorage) {
        try {
          chrome.storage.local.remove(key, () => resolve());
        } catch (error) {
          resolve();
        }
        return;
      }
      try {
        localStorage.removeItem('lighttab.' + key);
      } catch (error) {
        /* ignore */
      }
      resolve();
    });
  }

  function saveSettings() {
    return storageSet('settings', state.settings);
  }

  function saveLinks() {
    return storageSet('links', state.links);
  }

  /* ---------- helpers ---------- */

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function makeId() {
    return 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function normalizeUrl(value) {
    let text = String(value || '').trim();
    if (!text) return null;

    const hadScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(text);
    if (!hadScheme) text = 'https://' + text;
    try {
      const url = new URL(text);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
      if (!url.hostname) return null;
      if (!hadScheme && url.hostname !== 'localhost' && !url.hostname.includes('.')) {
        return null;
      }
      return url.href;
    } catch (error) {
      return null;
    }
  }

  function looksLikeUrl(value) {
    if (/\s/.test(value)) return false;
    if (/^(https?:\/\/|localhost[:/]|\d{1,3}(\.\d{1,3}){3}[:/])/i.test(value)) return true;
    return /^[^\s/]+\.[^\s/]{2,}(?::\d+)?(?:[/?#].*)?$/i.test(value);
  }

  function hostLabel(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '') || '快捷方式';
    } catch (error) {
      return '快捷方式';
    }
  }

  function firstChar(text) {
    const chars = Array.from(String(text || '').trim());
    return chars.length ? chars[0].toUpperCase() : '·';
  }

  function hashHue(text) {
    let hash = 0;
    const value = String(text || '');
    for (let i = 0; i < value.length; i += 1) {
      hash = (hash * 31 + value.charCodeAt(i)) % 360;
    }
    return 145 + (hash % 120);
  }

  function truncate(text, length) {
    const chars = Array.from(String(text || ''));
    return chars.length > length ? chars.slice(0, length).join('') + '…' : chars.join('');
  }

  function sanitizeLink(link) {
    if (!link || typeof link.url !== 'string') return null;
    const url = normalizeUrl(link.url);
    if (!url) return null;
    const title = typeof link.title === 'string' && link.title.trim()
      ? link.title.trim().slice(0, 40)
      : hostLabel(url);
    return {
      id: typeof link.id === 'string' && link.id ? link.id : makeId(),
      title,
      url
    };
  }

  function isTypingTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  /* ---------- color extraction ---------- */

  function rgbToHsl(r, g, b) {
    const red = r / 255;
    const green = g / 255;
    const blue = b / 255;
    const max = Math.max(red, green, blue);
    const min = Math.min(red, green, blue);
    const delta = max - min;
    const lightness = (max + min) / 2;
    let hue = 0;
    let saturation = 0;

    if (delta !== 0) {
      saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
      switch (max) {
        case red:
          hue = (green - blue) / delta + (green < blue ? 6 : 0);
          break;
        case green:
          hue = (blue - red) / delta + 2;
          break;
        default:
          hue = (red - green) / delta + 4;
      }
      hue *= 60;
    }

    return [hue, saturation, lightness];
  }

  function hueToRgb(p, q, t) {
    let value = t;
    if (value < 0) value += 1;
    if (value > 1) value -= 1;
    if (value < 1 / 6) return p + (q - p) * 6 * value;
    if (value < 1 / 2) return q;
    if (value < 2 / 3) return p + (q - p) * (2 / 3 - value) * 6;
    return p;
  }

  function hslToRgb(hue, saturation, lightness) {
    const h = (((hue % 360) + 360) % 360) / 360;
    const s = clamp(saturation, 0, 1);
    const l = clamp(lightness, 0, 1);
    if (s === 0) {
      const value = l * 255;
      return [value, value, value];
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return [
      hueToRgb(p, q, h + 1 / 3) * 255,
      hueToRgb(p, q, h) * 255,
      hueToRgb(p, q, h - 1 / 3) * 255
    ];
  }

  function luminance(rgb) {
    const channels = rgb.map((value) => {
      const channel = value / 255;
      return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function contrastRatio(a, b) {
    const lighter = Math.max(a, b);
    const darker = Math.min(a, b);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function paletteInk(hue, saturation, lightness) {
    const first = hslToRgb(hue, saturation / 100, lightness / 100);
    const second = hslToRgb(hue + 14, Math.min(100, saturation + 2) / 100, Math.max(0, lightness - 9) / 100);
    const l1 = luminance(first);
    const l2 = luminance(second);
    const white = 1;
    const dark = luminance([8, 17, 15]);
    const whiteContrast = Math.min(contrastRatio(l1, white), contrastRatio(l2, white));
    const darkContrast = Math.min(contrastRatio(l1, dark), contrastRatio(l2, dark));
    return whiteContrast >= darkContrast ? '#ffffff' : '#08110f';
  }

  function makePalette(hue, saturation, lightness) {
    const h = ((Math.round(hue) % 360) + 360) % 360;
    const s = clamp(Math.round(saturation), 0, 100);
    const l = clamp(Math.round(lightness), 0, 100);
    return { h, s: s + '%', l: l + '%', ink: paletteInk(h, s, l) };
  }

  function applyPalette(box, palette) {
    if (!box || !palette) return;
    box.style.setProperty('--tile-h', String(palette.h));
    box.style.setProperty('--tile-s', palette.s);
    box.style.setProperty('--tile-l', palette.l);
    box.style.setProperty('--icon-ink', palette.ink);
  }

  function sampleFavicon(image) {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return null;
    context.drawImage(image, 0, 0, 32, 32);
    const pixels = context.getImageData(0, 0, 32, 32).data;
    const bins = Array.from({ length: 12 }, () => ({ weight: 0, saturation: 0, lightness: 0, count: 0 }));
    let visible = 0;
    let colored = 0;
    let dark = 0;

    for (let index = 0; index < pixels.length; index += 4) {
      const alpha = pixels[index + 3];
      if (alpha < 40) continue;
      visible += 1;
      const [hue, saturation, lightness] = rgbToHsl(
        pixels[index],
        pixels[index + 1],
        pixels[index + 2]
      );

      if (lightness < 0.22) dark += 1;
      if (saturation > 0.2 && lightness > 0.08 && lightness < 0.9) {
        const binIndex = Math.min(11, Math.floor(hue / 30));
        const weight = saturation * (alpha / 255);
        bins[binIndex].weight += weight;
        bins[binIndex].saturation += saturation * weight;
        bins[binIndex].lightness += lightness * weight;
        bins[binIndex].count += 1;
        colored += 1;
      }
    }

    if (!visible) return null;

    let topIndex = 0;
    for (let index = 1; index < bins.length; index += 1) {
      if (bins[index].weight > bins[topIndex].weight) topIndex = index;
    }
    const top = bins[topIndex];
    if (top.weight > 0 && colored / visible >= 0.02) {
      const averageSaturation = top.saturation / top.weight;
      const saturation = clamp(averageSaturation * 82, 32, 44);
      return makePalette(topIndex * 30 + 15, saturation, 45);
    }
    if (dark / visible >= 0.05) {
      return makePalette(205, 10, 24);
    }
    return null;
  }

  function loadFaviconImage(src) {
    return new Promise((resolve) => {
      const image = new Image();
      image.decoding = 'async';
      image.referrerPolicy = 'no-referrer';
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = src;
    });
  }

  function faviconURL(url) {
    return chrome.runtime.getURL('/_favicon/?pageUrl=' + encodeURIComponent(url) + '&size=64');
  }

  function normalizeIconHost(hostname) {
    return String(hostname || '').toLowerCase().replace(/^www\./, '');
  }

  function matchBrandIcon(host) {
    if (!host) return null;
    if (BRAND_ICONS[host]) return BRAND_ICONS[host];
    const parts = host.split('.');
    for (let index = 1; index <= parts.length - 2; index += 1) {
      const candidate = parts.slice(index).join('.');
      if (BRAND_ICONS[candidate]) return BRAND_ICONS[candidate];
    }
    return null;
  }

  async function fetchWithTimeout(url, timeoutMs = ICON_FETCH_TIMEOUT, cacheMode = 'force-cache') {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { signal: controller.signal, cache: cacheMode, referrerPolicy: 'no-referrer' });
    } finally {
      clearTimeout(timer);
    }
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
      reader.onerror = () => reject(reader.error || new Error('blob read failed'));
      reader.readAsDataURL(blob);
    });
  }

  async function readCachedIcon(host) {
    if (!host) return null;
    try {
      const db = await openWallpaperDb();
      try {
        return await new Promise((resolve) => {
          if (!db.objectStoreNames.contains(ICON_STORE)) {
            resolve(null);
            return;
          }
          const tx = db.transaction(ICON_STORE, 'readonly');
          const req = tx.objectStore(ICON_STORE).get(host);
          let value = null;
          req.onsuccess = () => {
            value = req.result || null;
          };
          tx.oncomplete = () => {
            if (
              value &&
              typeof value.src === 'string' &&
              value.version === ICON_CACHE_VERSION &&
              Date.now() - Number(value.savedAt || 0) < ICON_CACHE_TTL
            ) {
              resolve({
                src: value.src,
                isBrand: Boolean(value.isBrand),
                brandColor: typeof value.brandColor === 'string' ? value.brandColor : '',
                palette: null
              });
            } else {
              resolve(null);
            }
          };
          tx.onerror = () => resolve(null);
          tx.onabort = () => resolve(null);
        });
      } finally {
        db.close();
      }
    } catch (error) {
      return null;
    }
  }

  async function writeCachedIcon(host, icon) {
    if (!host || !icon || !icon.src) return;
    try {
      const db = await openWallpaperDb();
      try {
        await new Promise((resolve) => {
          if (!db.objectStoreNames.contains(ICON_STORE)) {
            resolve();
            return;
          }
          const tx = db.transaction(ICON_STORE, 'readwrite');
          tx.objectStore(ICON_STORE).put(
            {
              src: icon.src,
              isBrand: Boolean(icon.isBrand),
              brandColor: icon.brandColor || '',
              version: ICON_CACHE_VERSION,
              savedAt: Date.now()
            },
            host
          );
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
          tx.onabort = () => resolve();
        });
      } finally {
        db.close();
      }
    } catch (error) {
      // Ignore cache write failures; the icon is still shown from memory.
    }
  }

  async function fetchBrandSvg(brand) {
    const sources = [
      { url: 'https://cdn.simpleicons.org/' + encodeURIComponent(brand.slug) + '/ffffff', needsFill: false },
      { url: 'https://cdn.jsdelivr.net/npm/simple-icons@14/icons/' + encodeURIComponent(brand.slug) + '.svg', needsFill: true }
    ];
    for (const source of sources) {
      try {
        const res = await fetchWithTimeout(source.url);
        if (!res.ok) continue;
        let text = await res.text();
        if (!text || text.length > 65536 || !/<svg[\s>]/i.test(text)) continue;
        if (source.needsFill && !/fill=/i.test(text)) {
          text = text.replace(/<svg\b/i, '<svg fill="#ffffff"');
        }
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(text);
      } catch (error) {
        // Try next CDN mirror.
      }
    }
    return null;
  }

  async function fetchRemoteIconDataUrl(url) {
    try {
      const res = await fetchWithTimeout(url);
      if (!res.ok) return null;
      const blob = await res.blob();
      if (!blob || !blob.size || blob.size > 512 * 1024) return null;
      if (blob.type && !blob.type.startsWith('image/')) return null;
      const dataUrl = await blobToDataUrl(blob);
      if (!dataUrl) return null;
      const img = await loadFaviconImage(dataUrl);
      if (!img || img.naturalWidth < 32 || img.naturalHeight < 32) return null;
      return dataUrl;
    } catch (error) {
      return null;
    }
  }

  async function resolveFavicon(url) {
    let siteUrl;
    try {
      siteUrl = new URL(url);
      if (siteUrl.protocol !== 'http:' && siteUrl.protocol !== 'https:') return null;
    } catch (error) {
      return null;
    }

    const host = normalizeIconHost(siteUrl.hostname);

    // 1. Local IndexedDB cache (instant, 0 network requests)
    const cached = await readCachedIcon(host);
    if (cached) return cached;

    // 2. Simple Icons brand vector library (crisp SVG + brand color plate)
    const brand = matchBrandIcon(host);
    if (brand) {
      const svgDataUrl = await fetchBrandSvg(brand);
      if (svgDataUrl) {
        const result = { src: svgDataUrl, isBrand: true, brandColor: brand.color, palette: null };
        writeCachedIcon(host, result);
        return result;
      }
    }

    // 3. Third-party HD icon libraries (128px+ PNG/SVG, cached locally)
    const hdSources = [
      'https://icon.horse/icon/' + encodeURIComponent(host),
      'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(host) + '&sz=128'
    ];
    for (const src of hdSources) {
      const dataUrl = await fetchRemoteIconDataUrl(src);
      if (dataUrl) {
        const result = { src: dataUrl, isBrand: false, brandColor: '', palette: null };
        writeCachedIcon(host, result);
        return result;
      }
    }

    // 4. Direct high-res apple-touch-icon on the target site
    const touchSrc = new URL('/apple-touch-icon.png', siteUrl.origin).href;
    const touchImage = await loadFaviconImage(touchSrc);
    if (touchImage && touchImage.naturalWidth >= 32) {
      return { src: touchSrc, isBrand: false, brandColor: '', palette: null };
    }

    // 5. Browser local favicon cache & /favicon.ico fallback
    if (canFavicon) {
      const nativeUrl = faviconURL(url);
      const nativeImage = await loadFaviconImage(nativeUrl);
      if (nativeImage) {
        try {
          const palette = sampleFavicon(nativeImage);
          if (palette) return { src: nativeUrl, isBrand: false, brandColor: '', palette };
        } catch (error) {
          // Cross-origin canvas read failure.
        }
      }
    }

    const icoSrc = new URL('/favicon.ico', siteUrl.origin).href;
    const icoImage = await loadFaviconImage(icoSrc);
    if (icoImage) return { src: icoSrc, isBrand: false, brandColor: '', palette: null };

    return null;
  }

  function showFavicon(tile, icon) {
    const box = $('.icon-box', tile);
    const image = $('.fav-icon', tile);
    if (!box || !image || !icon) return;
    box.classList.remove('has-favicon');
    box.classList.toggle('is-brand', Boolean(icon.isBrand));
    if (icon.isBrand && icon.brandColor) {
      box.style.setProperty('--brand-bg', icon.brandColor);
    } else {
      box.style.removeProperty('--brand-bg');
    }
    image.onload = () => {
      if (image.src === icon.src) box.classList.add('has-favicon');
    };
    image.onerror = () => {
      box.classList.remove('has-favicon', 'is-brand');
      box.style.removeProperty('--brand-bg');
    };
    image.src = icon.src;
  }

  function applyFavoriteColor(tile, link) {
    const box = $('.icon-box', tile);
    if (!box) return;

    if (iconCache.has(link.url)) {
      const cached = iconCache.get(link.url);
      if (cached) {
        if (cached.palette) applyPalette(box, cached.palette);
        showFavicon(tile, cached);
      }
      return;
    }

    let promise = iconPromises.get(link.url);
    if (!promise) {
      promise = resolveFavicon(link.url)
        .then((icon) => {
          iconCache.set(link.url, icon);
          return icon;
        })
        .catch(() => {
          iconCache.set(link.url, null);
          return null;
        });
      iconPromises.set(link.url, promise);
    }

    promise.then((icon) => {
      if (!icon || !tile.isConnected) return;
      const currentBox = $('.icon-box', tile);
      if (currentBox && icon.palette) applyPalette(currentBox, icon.palette);
      showFavicon(tile, icon);
    });
  }

  function colorizeVisiblePage() {
    if (!els.grid) return;
    const page = els.grid.children[state.pageIndex];
    if (!page) return;
    $$('.tile[data-id]', page).forEach((tile) => {
      const link = state.links.find((item) => item.id === tile.dataset.id);
      if (link) applyFavoriteColor(tile, link);
    });
  }

  /* ---------- theme ---------- */

  function applyTheme(theme) {
    const next = THEMES.includes(theme) ? theme : 'auto';
    state.settings.theme = next;
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('lighttab.theme', next);
    } catch (error) {
      /* ignore */
    }
  }

  function updateThemeButtons() {
    $$('[data-theme-choice]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === state.settings.theme));
    });
  }

  function chooseTheme(theme) {
    if (state.settings.theme === theme) return;
    applyTheme(theme);
    updateThemeButtons();
    saveSettings();
  }

  function applyPaletteTheme(palette) {
    const next = PALETTES.includes(palette) ? palette : DEFAULT_SETTINGS.palette;
    state.settings.palette = next;
    document.documentElement.dataset.palette = next;
    try {
      localStorage.setItem('lighttab.palette', next);
    } catch (error) {
      /* ignore */
    }
  }

  function updatePaletteButtons() {
    $$('[data-palette-choice]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.paletteChoice === state.settings.palette));
    });
  }

  function choosePalette(palette) {
    if (state.settings.palette === palette) return;
    applyPaletteTheme(palette);
    updatePaletteButtons();
    saveSettings();
  }

  async function clearIconCacheDb() {
    try {
      const db = await openWallpaperDb();
      try {
        await new Promise((resolve) => {
          if (!db.objectStoreNames.contains(ICON_STORE)) {
            resolve();
            return;
          }
          const tx = db.transaction(ICON_STORE, 'readwrite');
          tx.objectStore(ICON_STORE).clear();
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
          tx.onabort = () => resolve();
        });
      } finally {
        db.close();
      }
    } catch (error) {
      /* ignore */
    }
  }

  async function clearAllCaches() {
    if (els.clearCache) els.clearCache.disabled = true;
    try {
      iconCache.clear();
      iconPromises.clear();
      await Promise.all([
        clearIconCacheDb(),
        storageRemove('weatherCache'),
        storageRemove('weatherLocation'),
        storageRemove('quoteCache')
      ]);
      colorizeVisiblePage();
      initQuote();
      initWeather();
      showToast('已清理图标、天气与每日一句缓存');
    } finally {
      if (els.clearCache) els.clearCache.disabled = false;
    }
  }

  function getCurrentVersion() {
    try {
      if (typeof chrome !== 'undefined' && chrome.runtime && typeof chrome.runtime.getManifest === 'function') {
        const manifest = chrome.runtime.getManifest();
        if (manifest && manifest.version) return String(manifest.version);
      }
    } catch (error) {
      /* fallback */
    }
    return APP_VERSION_FALLBACK;
  }

  function compareVersions(a, b) {
    const pa = String(a || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let index = 0; index < len; index += 1) {
      const diff = (pa[index] || 0) - (pb[index] || 0);
      if (diff !== 0) return diff;
    }
    return 0;
  }

  function setUpdateStatus(message, options = {}) {
    if (!els.updateStatus) return;
    els.updateStatus.replaceChildren();
    els.updateStatus.hidden = !message;
    els.updateStatus.dataset.state = options.state || 'info';
    if (!message) return;
    els.updateStatus.appendChild(document.createTextNode(message));
    if (options.href) {
      const link = document.createElement('a');
      link.href = options.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = options.linkText || '前往 GitHub';
      els.updateStatus.appendChild(link);
    }
  }

  async function checkForUpdates() {
    if (!els.checkUpdate || els.checkUpdate.disabled) return;
    els.checkUpdate.disabled = true;
    setUpdateStatus('正在向 GitHub 检查更新…', { state: 'loading' });
    const current = getCurrentVersion();
    try {
      const res = await fetchWithTimeout(GITHUB_RELEASES_API, 8000, 'no-store');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const latestRaw = String((data && data.tag_name) || '').trim();
      const latest = latestRaw.replace(/^v/i, '');
      const releaseUrl = (data && typeof data.html_url === 'string' && data.html_url.startsWith('https://'))
        ? data.html_url
        : GITHUB_RELEASES_PAGE;
      if (!latest) {
        setUpdateStatus('暂未找到发布版本。', { state: 'info', href: GITHUB_RELEASES_PAGE, linkText: '查看 Releases' });
        return;
      }
      if (compareVersions(latest, current) > 0) {
        setUpdateStatus('发现新版本 v' + latest + '（当前 v' + current + '）', {
          state: 'available',
          href: releaseUrl,
          linkText: '前往下载'
        });
        showToast('发现新版本 v' + latest);
      } else {
        setUpdateStatus('当前已是最新版本（v' + current + '）。', {
          state: 'latest',
          href: releaseUrl,
          linkText: '查看发行说明'
        });
      }
    } catch (error) {
      setUpdateStatus('检查更新失败，请稍后重试。', {
        state: 'error',
        href: GITHUB_RELEASES_PAGE,
        linkText: '打开 GitHub Releases'
      });
    } finally {
      els.checkUpdate.disabled = false;
    }
  }

  function applyClockAlign(align) {
    const next = CLOCK_ALIGNS.includes(align) ? align : 'left';
    state.settings.clockAlign = next;
    els.page.classList.toggle('align-center', next === 'center');
    els.hero.classList.toggle('align-center', next === 'center');
    els.quick.classList.toggle('align-center', next === 'center');
    $$('[data-clock-align]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.clockAlign === next));
    });
  }

  function chooseClockAlign(align) {
    if (state.settings.clockAlign === align) return;
    applyClockAlign(align);
    saveSettings();
  }

  function applyOpenMode(openInNewTab) {
    state.settings.openInNewTab = !!openInNewTab;
    $$('[data-open-mode]').forEach((button) => {
      const isNew = button.dataset.openMode === 'new';
      button.setAttribute('aria-pressed', String(isNew === state.settings.openInNewTab));
    });
    $$('.tile[data-id] a.link', els.grid).forEach((anchor) => {
      anchor.target = state.settings.openInNewTab ? '_blank' : '_self';
      anchor.rel = state.settings.openInNewTab ? 'noopener' : '';
    });
  }

  function chooseOpenMode(mode) {
    const next = mode === 'new';
    if (next === state.settings.openInNewTab) return;
    applyOpenMode(next);
    saveSettings();
  }

  /* ---------- clock ---------- */

  function greetingKeyForHour(hour) {
    if (hour >= 5 && hour < 9) return 'dawn';
    if (hour >= 9 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 14) return 'noon';
    if (hour >= 14 && hour < 18) return 'afternoon';
    if (hour >= 18 && hour < 23) return 'evening';
    return 'night';
  }

  function greetingIconForHour(hour) {
    if (hour >= 5 && hour < 8) return 'sunrise';
    if (hour >= 8 && hour < 17) return 'sun';
    if (hour >= 17 && hour < 20) return 'sunset';
    return 'moon';
  }

  let digitCells = null;

  const CLOCK_STROKE_EM = 0.045;

  function measureDigitCells() {
    const style = getComputedStyle(els.clock);
    const context = document.createElement('canvas').getContext('2d');
    if (!context) return;
    context.font = (style.fontWeight || '500') + ' 100px ' + style.fontFamily;
    const gap = 0.075;
    const plain = new Map();
    const stroked = new Map();
    let maxPlain = 0;
    for (let digit = 0; digit <= 9; digit += 1) {
      const metrics = context.measureText(String(digit));
      const left = metrics.actualBoundingBoxLeft;
      const right = metrics.actualBoundingBoxRight;
      const ink = right + left;
      if (!(ink > 4)) continue;
      const plainWidth = ink / 100 + gap;
      const strokeWidth = (ink + CLOCK_STROKE_EM * 100) / 100 + gap;
      plain.set(String(digit), {
        width: plainWidth.toFixed(4) + 'em',
        dx: (left / 100 + gap / 2).toFixed(4) + 'em'
      });
      stroked.set(String(digit), {
        width: strokeWidth.toFixed(4) + 'em',
        dx: (left / 100 + CLOCK_STROKE_EM / 2 + gap / 2).toFixed(4) + 'em'
      });
      maxPlain = Math.max(maxPlain, plainWidth);
    }
    if (plain.size !== 10) return;
    digitCells = { plain, stroked };
    const root = document.documentElement.style;
    root.setProperty('--clock-seconds-width', (maxPlain * 2).toFixed(4) + 'em');
  }

  function applyDigitCells() {
    if (!digitCells) return;
    const paint = (element, cells) => {
      const cell = cells.get(element.textContent);
      if (!cell) return;
      element.style.width = cell.width;
      element.style.transform = 'translateX(' + cell.dx + ')';
    };
    paint(els.clockH1, digitCells.stroked);
    paint(els.clockH2, digitCells.stroked);
    paint(els.clockM1, digitCells.stroked);
    paint(els.clockM2, digitCells.stroked);
    paint(els.clockS1, digitCells.plain);
    paint(els.clockS2, digitCells.plain);
  }

  function updateClock() {
    const now = new Date();
    const hour = now.getHours();
    const hours = String(hour).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    els.clockH1.textContent = hours[0];
    els.clockH2.textContent = hours[1];
    els.clockM1.textContent = minutes[0];
    els.clockM2.textContent = minutes[1];
    els.clockS1.textContent = seconds[0];
    els.clockS2.textContent = seconds[1];

    const showSeconds = !!state.settings.showSeconds;
    els.clock.setAttribute('aria-label',
      showSeconds ? hours + ':' + minutes + ':' + seconds : hours + ':' + minutes);
    els.clock.dateTime = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0') + 'T' +
      hours + ':' + minutes + ':' + seconds;

    const key = greetingKeyForHour(hour);
    if (state.greetingKey !== key) {
      state.greetingKey = key;
      const variants = GREETINGS[key];
      els.greeting.textContent = variants[state.greetingSeed % variants.length];
    }
    const icon = '#i-' + greetingIconForHour(hour);
    if (els.greetIconUse.getAttribute('href') !== icon) {
      els.greetIconUse.setAttribute('href', icon);
    }

    const dateKey = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    if (state.dateKey !== dateKey) {
      state.dateKey = dateKey;
      els.dateline.textContent = (now.getMonth() + 1) + '月' + now.getDate() + '日 · ' + WEEKDAYS[now.getDay()];
    }
    applyDigitCells();
  }

  function stopClock() {
    if (clockTimer) {
      clearTimeout(clockTimer);
      clockTimer = null;
    }
  }

  function tickClock() {
    updateClock();
    const now = new Date();
    const wait = state.settings.showSeconds
      ? 1000 - now.getMilliseconds() + 12
      : 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 24;
    clockTimer = setTimeout(tickClock, Math.max(100, wait));
  }

  function startClock() {
    stopClock();
    tickClock();
  }

  function applySeconds(show) {
    state.settings.showSeconds = !!show;
    els.clockSeconds.hidden = !state.settings.showSeconds;
    els.secondsToggle.setAttribute('aria-checked', String(state.settings.showSeconds));
    els.secondsState.textContent = state.settings.showSeconds ? '开' : '关';
    startClock();
  }

  function toggleSeconds() {
    applySeconds(!state.settings.showSeconds);
    saveSettings();
  }

  /* ---------- weather ---------- */

  function weatherLabel(code) {
    return WEATHER_LABELS[code] || '天气';
  }

  function weatherGroup(code) {
    if (code === 0) return 'clear';
    if (code === 1 || code === 2) return 'partly';
    if (code === 45 || code === 48) return 'fog';
    if (code >= 51 && code <= 57) return 'drizzle';
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    if (code >= 95) return 'thunder';
    return 'cloudy';
  }

  function weatherIconId(code, isDay) {
    const group = weatherGroup(code);
    if (!isDay && group === 'clear') return 'w-moon';
    if (!isDay && group === 'partly') return 'w-partly-night';
    if (group === 'clear') return 'w-sun';
    if (group === 'partly') return 'w-partly';
    if (group === 'fog') return 'w-fog';
    if (group === 'drizzle' || group === 'rain') return 'w-rain';
    if (group === 'snow') return 'w-snow';
    if (group === 'thunder') return 'w-thunder';
    return 'w-cloud';
  }

  function updateWeatherToggle() {
    const enabled = !!state.settings.weatherEnabled;
    els.weatherState.textContent = enabled ? '开' : '关';
    els.weatherToggle.setAttribute('aria-checked', String(enabled));
  }

  function renderWeather(data) {
    if (!data) {
      hideWeather();
      return;
    }
    const hour = new Date().getHours();
    const isDay = typeof data.isDay === 'boolean' ? data.isDay : (hour >= 6 && hour < 19);
    els.weatherIconUse.setAttribute('href', '#' + weatherIconId(data.code, isDay));
    const city = String(data.city || '').trim();
    const label = weatherLabel(data.code) + ' ' + Math.round(data.temperature) + '°';
    els.weatherText.textContent = city ? city + ' ' + label : label;
    els.weather.hidden = false;
  }

  function hideWeather() {
    els.weather.hidden = true;
    els.weatherText.textContent = '';
  }

  async function fetchJson(url) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(url, {
        cache: 'no-store',
        credentials: 'omit',
        signal: controller.signal
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return await response.json();
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function localizeCityName(name, country) {
    if (!name || /[\u3400-\u9fff]/.test(name)) return name;
    try {
      const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
      url.searchParams.set('name', name);
      url.searchParams.set('count', '1');
      url.searchParams.set('language', 'zh');
      url.searchParams.set('format', 'json');
      if (country) url.searchParams.set('country', country);
      const data = await fetchJson(url.toString());
      const result = data && data.results && data.results[0];
      if (result && /[\u3400-\u9fff]/.test(result.name || '')) return result.name;
      if (result && /[\u3400-\u9fff]/.test(result.admin1 || '')) return result.admin1;
    } catch (error) {
      /* keep the original name */
    }
    return name;
  }

  function updateCityChips() {
    if (!els.weatherCities) return;
    const current = String(state.settings.weatherCity || '').trim();
    $$('[data-city-choice]', els.weatherCities).forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.cityChoice === current));
    });
  }

  async function resolveWeatherLocation(query) {
    if (!query) return null;
    const cached = await storageGet('weatherLocation');
    if (cached && cached.v === LOCATION_CACHE_VERSION && cached.query === query && cached.lat &&
        Date.now() - cached.ts < 7 * 24 * 60 * 60 * 1000) {
      return cached;
    }

    const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
    url.searchParams.set('name', query);
    url.searchParams.set('count', '1');
    url.searchParams.set('language', 'zh');
    url.searchParams.set('format', 'json');
    const data = await fetchJson(url.toString());
    const result = data && data.results && data.results[0];
    if (!result) throw new Error('city not found');
    const location = {
      v: LOCATION_CACHE_VERSION,
      ts: Date.now(),
      query,
      lat: result.latitude,
      lon: result.longitude,
      city: result.name
    };
    await storageSet('weatherLocation', location);
    return location;
  }

  async function refreshWeather(force) {
    const query = String(state.settings.weatherCity || '').trim();
    if (!state.settings.weatherEnabled || !query) {
      hideWeather();
      return false;
    }

    const cached = await storageGet('weatherCache');
    if (!force && cached && cached.v === LOCATION_CACHE_VERSION && cached.query === query &&
        Date.now() - cached.ts < 30 * 60 * 1000) {
      renderWeather(cached);
      return true;
    }

    try {
      const location = await resolveWeatherLocation(query);
      if (!location) {
        hideWeather();
        return false;
      }
      const url = new URL('https://api.open-meteo.com/v1/forecast');
      url.searchParams.set('latitude', String(location.lat));
      url.searchParams.set('longitude', String(location.lon));
      url.searchParams.set('current', 'temperature_2m,weather_code,is_day');
      url.searchParams.set('timezone', 'auto');
      const data = await fetchJson(url.toString());
      const current = data && data.current;
      if (!current || typeof current.temperature_2m !== 'number') {
        throw new Error('weather unavailable');
      }
      const weather = {
        v: LOCATION_CACHE_VERSION,
        ts: Date.now(),
        query,
        city: location.city,
        temperature: current.temperature_2m,
        code: current.weather_code,
        isDay: current.is_day === 1,
        lat: location.lat,
        lon: location.lon
      };
      await storageSet('weatherCache', weather);
      renderWeather(weather);
      return true;
    } catch (error) {
      if (cached && cached.v === LOCATION_CACHE_VERSION && cached.query === query) {
        renderWeather(cached);
        return true;
      }
      hideWeather();
      return false;
    }
  }

  async function initWeather() {
    els.weatherCity.value = state.settings.weatherCity || '';
    updateWeatherToggle();
    updateCityChips();

    const query = String(state.settings.weatherCity || '').trim();
    if (!state.settings.weatherEnabled || !query) {
      hideWeather();
      return;
    }

    const cached = await storageGet('weatherCache');
    if (cached && cached.query === query) {
      renderWeather(cached);
      if (Date.now() - cached.ts < 30 * 60 * 1000) return;
    }
    refreshWeather(false);
  }

  async function applyWeatherCity() {
    const city = els.weatherCity.value.trim();
    state.settings.weatherCity = city;
    updateCityChips();
    if (!city) {
      saveSettings();
      hideWeather();
      showToast('已清除天气城市');
      return;
    }
    if (!state.settings.weatherEnabled) {
      state.settings.weatherEnabled = true;
      updateWeatherToggle();
    }
    saveSettings();
    const ok = await refreshWeather(true);
    showToast(ok
      ? '天气已切换到 ' + city
      : '天气获取失败，请检查城市名或网络');
  }

  async function toggleWeather() {
    state.settings.weatherEnabled = !state.settings.weatherEnabled;
    saveSettings();
    updateWeatherToggle();
    if (state.settings.weatherEnabled) {
      const city = String(state.settings.weatherCity || '').trim();
      if (!city) {
        showToast('请先选择或输入城市');
        return;
      }
      const ok = await refreshWeather(true);
      if (!ok) showToast('天气获取失败，请检查网络');
    } else {
      hideWeather();
    }
  }

  /* ---------- daily quote ---------- */

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function todayKey() {
    const now = new Date();
    return now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate());
  }

  function quoteForDay(step) {
    const now = new Date();
    const base = now.getFullYear() * 373 + (now.getMonth() + 1) * 31 + now.getDate();
    const index = (((base + step) % QUOTES.length) + QUOTES.length) % QUOTES.length;
    return QUOTES[index];
  }

  function paintQuote(quote) {
    els.quoteText.textContent = '“' + quote.text + '”';
    els.quoteFrom.textContent = quote.from ? '— ' + quote.from : '';
  }

  function showQuote(quote, immediate) {
    state.quote = quote;
    if (immediate) {
      els.quote.classList.remove('is-swapping');
      paintQuote(quote);
      return;
    }
    els.quote.classList.add('is-swapping');
    window.setTimeout(() => {
      paintQuote(quote);
      els.quote.classList.remove('is-swapping');
    }, 150);
  }

  function nextQuote() {
    state.quoteTouched = true;
    state.quoteStep += 1;
    showQuote(quoteForDay(state.quoteStep), false);
  }

  function updateQuoteToggle() {
    const enabled = !!state.settings.quoteOnline;
    els.quoteState.textContent = enabled ? '开' : '关';
    els.quoteToggle.setAttribute('aria-checked', String(enabled));
  }

  async function initQuote() {
    state.quoteTouched = false;
    state.quoteStep = 0;
    showQuote(quoteForDay(0), true);
    updateQuoteToggle();
    if (!state.settings.quoteOnline) return;

    const cache = await storageGet('quoteCache');
    if (cache && cache.date === todayKey() && cache.text) {
      showQuote({ text: cache.text, from: cache.from || '' }, false);
      return;
    }

    try {
      const data = await fetchJson('https://v2.jinrishici.com/one.json');
      if (!data || data.status !== 'success' || !data.data || !data.data.content) {
        throw new Error('empty quote');
      }
      const origin = data.data.origin || {};
      let text = String(data.data.content).trim();
      if (text && !/[。！？…，、；：”』」]$/.test(text)) text += '。';
      const title = origin.title ? '《' + origin.title + '》' : '';
      const from = (origin.author || '') + title;
      const quote = { text, from };
      await storageSet('quoteCache', { date: todayKey(), text: quote.text, from: quote.from });
      if (!state.quoteTouched) showQuote(quote, false);
    } catch (error) {
      /* keep the local quote */
    }
  }

  function toggleQuoteOnline() {
    state.settings.quoteOnline = !state.settings.quoteOnline;
    updateQuoteToggle();
    saveSettings();
    if (state.settings.quoteOnline) initQuote();
  }

  /* ---------- wallpaper ---------- */

  function wallpaperError(message) {
    const error = new Error(message);
    error.userFacing = true;
    return error;
  }

  function wallpaperClamp(value, min, max, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? clamp(Math.round(number), min, max) : fallback;
  }

  function normalizeWallpaperUrl(value) {
    let text = String(value || '').trim();
    if (!text) return null;
    if (text.startsWith('//')) text = 'https:' + text;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(text)) return null;
    let url;
    try {
      url = new URL(text);
    } catch (error) {
      return null;
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (url.username || url.password) return null;
    if (url.href.length > 2048) return null;
    return url.href;
  }

  function openWallpaperDb() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('indexedDB unavailable'));
        return;
      }
      let request;
      try {
        request = indexedDB.open(WALLPAPER_DB, ASSETS_DB_VERSION);
      } catch (error) {
        reject(error);
        return;
      }
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(WALLPAPER_STORE)) db.createObjectStore(WALLPAPER_STORE);
        if (!db.objectStoreNames.contains(ICON_STORE)) db.createObjectStore(ICON_STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('indexedDB open failed'));
      request.onblocked = () => reject(new Error('indexedDB blocked'));
    });
  }

  async function readWallpaperAsset() {
    const db = await openWallpaperDb();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(WALLPAPER_STORE, 'readonly');
        const request = tx.objectStore(WALLPAPER_STORE).get(WALLPAPER_KEY);
        let value = null;
        request.onsuccess = () => {
          value = request.result || null;
        };
        request.onerror = () => reject(request.error || new Error('wallpaper read failed'));
        tx.oncomplete = () => resolve(value && value.blob instanceof Blob ? value : null);
        tx.onerror = () => reject(tx.error || request.error || new Error('wallpaper read failed'));
        tx.onabort = () => reject(tx.error || new Error('wallpaper read aborted'));
      });
    } finally {
      db.close();
    }
  }

  async function writeWallpaperAsset(asset) {
    const db = await openWallpaperDb();
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(WALLPAPER_STORE, 'readwrite');
        tx.objectStore(WALLPAPER_STORE).put(asset, WALLPAPER_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error('wallpaper write failed'));
        tx.onabort = () => reject(tx.error || new Error('wallpaper write aborted'));
      });
    } finally {
      db.close();
    }
  }

  async function removeWallpaperAsset() {
    const db = await openWallpaperDb();
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(WALLPAPER_STORE, 'readwrite');
        tx.objectStore(WALLPAPER_STORE).delete(WALLPAPER_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error('wallpaper remove failed'));
        tx.onabort = () => reject(tx.error || new Error('wallpaper remove aborted'));
      });
    } finally {
      db.close();
    }
  }

  function preloadWallpaperImage(url, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      let settled = false;
      const timer = window.setTimeout(() => finish(false), timeoutMs);
      function finish(ok) {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        image.onload = null;
        image.onerror = null;
        if (ok && image.naturalWidth > 0 && image.naturalHeight > 0) resolve();
        else reject(new Error('wallpaper load failed'));
      }
      image.decoding = 'async';
      image.referrerPolicy = 'no-referrer';
      image.onload = () => finish(true);
      image.onerror = () => finish(false);
      image.src = url;
    });
  }

  async function decodeWallpaperFile(file) {
    if (typeof createImageBitmap === 'function') {
      try {
        return await createImageBitmap(file, { imageOrientation: 'from-image' });
      } catch (error) {
        /* try the browser's regular image decoder */
      }
      try {
        return await createImageBitmap(file);
      } catch (error) {
        /* fall through to <img> decoding */
      }
    }
    return await new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(url);
        resolve(image);
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('decode failed'));
      };
      image.src = url;
    });
  }

  async function processWallpaperFile(file) {
    if (!file) throw wallpaperError('未选择图片。');
    if (file.type && !file.type.startsWith('image/')) throw wallpaperError('请选择图片文件。');
    if (file.size > WALLPAPER_MAX_BYTES) throw wallpaperError('图片超过 20 MB，请先压缩后再上传。');
    let source = null;
    let canvas = null;
    try {
      try {
        source = await decodeWallpaperFile(file);
      } catch (error) {
        throw wallpaperError('无法读取这张图片，请换一张 JPG、PNG 或 WebP 试试。');
      }
      const width = source.width || source.naturalWidth || 0;
      const height = source.height || source.naturalHeight || 0;
      if (!width || !height) throw wallpaperError('无法读取图片尺寸，请换一张试试。');
      const scale = Math.min(
        1,
        WALLPAPER_MAX_SIDE / Math.max(width, height),
        Math.sqrt(WALLPAPER_MAX_PIXELS / (width * height))
      );
      const targetWidth = Math.max(1, Math.round(width * scale));
      const targetHeight = Math.max(1, Math.round(height * scale));
      canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const context = canvas.getContext('2d');
      if (!context) throw wallpaperError('当前浏览器无法处理这张图片。');
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      context.drawImage(source, 0, 0, targetWidth, targetHeight);
      let blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.86));
      if (!blob) blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
      if (!blob) throw wallpaperError('图片处理失败，请换一张试试。');
      return {
        blob,
        name: String(file.name || '本地图片').slice(0, 120),
        width: targetWidth,
        height: targetHeight
      };
    } finally {
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
      if (source && typeof source.close === 'function') source.close();
    }
  }

  function showWallpaper(url) {
    const root = document.documentElement;
    if (!url) {
      els.wallpaper.hidden = true;
      els.wallpaperLayer.style.backgroundImage = '';
      root.dataset.wallpaper = 'off';
      state.wallpaperShownUrl = '';
      return;
    }
    const safe = String(url).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/[\r\n]/g, '');
    els.wallpaperLayer.style.backgroundImage = 'url("' + safe + '")';
    els.wallpaper.hidden = false;
    root.dataset.wallpaper = 'on';
    state.wallpaperShownUrl = url;
  }

  function applyWallpaperLook() {
    if (!els.page) return;
    const root = document.documentElement;
    const blur = wallpaperClamp(state.settings.wallpaperBlur, 0, 24, 0);
    const mask = wallpaperClamp(state.settings.wallpaperMask, 0, 80, DEFAULT_SETTINGS.wallpaperMask);
    const tone = WALLPAPER_TONES.includes(state.settings.wallpaperTone) ? state.settings.wallpaperTone : 'auto';
    state.settings.wallpaperBlur = blur;
    state.settings.wallpaperMask = mask;
    state.settings.wallpaperTone = tone;
    root.style.setProperty('--wp-blur', blur + 'px');
    root.style.setProperty('--wp-blur-scale', (1 + (blur / 24) * 0.12).toFixed(3));
    root.style.setProperty('--wp-mask-alpha', (mask / 100).toFixed(2));
    root.dataset.wallpaperMask = tone;
    if (els.wallpaperBlur) {
      els.wallpaperBlur.value = String(blur);
      els.wallpaperBlur.style.setProperty('--fill', (blur / 24) * 100 + '%');
      els.wallpaperBlurValue.textContent = blur + ' px';
    }
    if (els.wallpaperMask) {
      els.wallpaperMask.value = String(mask);
      els.wallpaperMask.style.setProperty('--fill', (mask / 80) * 100 + '%');
      els.wallpaperMaskValue.textContent = mask + '%';
    }
    if (els.wallpaperMaskSeg) {
      $$('[data-wallpaper-tone]', els.wallpaperMaskSeg).forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.wallpaperTone === tone));
      });
    }
  }

  function setWallpaperError(message) {
    if (!els.wallpaperError) return;
    els.wallpaperError.textContent = message || '';
    els.wallpaperError.hidden = !message;
  }

  function updateWallpaperUi() {
    if (!els.wallpaper) return;
    const source = WALLPAPER_SOURCES.includes(state.settings.wallpaperSource) ? state.settings.wallpaperSource : 'none';
    const busy = state.wallpaperBusy;
    const active = source !== 'none';
    els.wallpaperUpload.disabled = !!busy;
    els.wallpaperBing.disabled = !!busy;
    els.wallpaperAnime.disabled = !!busy;
    els.wallpaperUrlApply.disabled = !!busy;
    els.wallpaperFile.disabled = !!busy;
    els.wallpaperRemove.disabled = !!busy || !active;
    els.wallpaperControls.inert = !!busy || !active;
    els.wallpaperSwatch.dataset.source = source;
    els.wallpaperBingLabel.textContent = busy === 'bing' ? '获取中…' : '必应每日';
    els.wallpaperAnimeLabel.textContent = busy === 'anime' ? '获取中…' : (source === 'anime' ? '换一张' : '二次元每日');
    els.wallpaperUpload.querySelector('.wallpaper-action-label').textContent = busy === 'upload' ? '处理中…' : '上传图片';
    document.documentElement.dataset.wallpaperSource = source;
    if (busy === 'upload') {
      els.wallpaperMeta.textContent = '正在处理本地图片…';
      els.wallpaperSub.textContent = '压缩后会保存在这台浏览器';
      return;
    }
    if (busy === 'bing') {
      els.wallpaperMeta.textContent = '正在获取必应每日一图…';
      els.wallpaperSub.textContent = '稍等片刻';
      return;
    }
    if (busy === 'anime') {
      els.wallpaperMeta.textContent = '正在获取二次元壁纸…';
      els.wallpaperSub.textContent = '每日自动轮换，点击可随时换一张';
      return;
    }
    if (busy === 'url') {
      els.wallpaperMeta.textContent = '正在加载图片链接…';
      els.wallpaperSub.textContent = '会先验证图片是否能正常加载';
      return;
    }
    if (busy === 'remove') {
      els.wallpaperMeta.textContent = '正在移除壁纸…';
      els.wallpaperSub.textContent = '恢复默认渐变背景';
      return;
    }
    if (source === 'upload') {
      els.wallpaperMeta.textContent = '本地图片';
      els.wallpaperSub.textContent = (state.settings.wallpaperName || '本地图片') + ' · 仅保存在这台浏览器';
    } else if (source === 'url') {
      els.wallpaperMeta.textContent = '图片链接';
      let label = state.settings.wallpaperUrl || '';
      try {
        const parsed = new URL(label);
        label = parsed.hostname + (parsed.pathname !== '/' ? parsed.pathname : '');
      } catch (error) {
        /* keep the raw value */
      }
      els.wallpaperSub.textContent = label || '来自你填写的图片地址';
    } else if (source === 'bing') {
      els.wallpaperMeta.textContent = '必应每日一图';
      const parts = [];
      if (state.settings.wallpaperBingTitle) parts.push(state.settings.wallpaperBingTitle);
      if (state.settings.wallpaperBingDate) parts.push(state.settings.wallpaperBingDate);
      els.wallpaperSub.textContent = parts.length ? parts.join(' · ') : '来自 bing.com';
    } else if (source === 'anime') {
      els.wallpaperMeta.textContent = '二次元每日轮换';
      els.wallpaperSub.textContent = state.settings.wallpaperAnimeDate
        ? '今日壁纸 · ' + state.settings.wallpaperAnimeDate + '（再次点击可换一张）'
        : '每日自动轮换';
    } else {
      els.wallpaperMeta.textContent = '主题色实时晕染';
      els.wallpaperSub.textContent = '上传本地图片，或试试必应 / 二次元每日壁纸';
    }
  }

  function setWallpaperBusy(busy) {
    state.wallpaperBusy = busy || false;
    updateWallpaperUi();
  }

  function commitRemoteWallpaper(patch, url) {
    const previousSource = state.settings.wallpaperSource;
    const previousObjectUrl = state.wallpaperObjectUrl;
    state.wallpaperObjectUrl = '';
    if (previousObjectUrl) URL.revokeObjectURL(previousObjectUrl);
    Object.assign(state.settings, patch);
    showWallpaper(url);
    if (els.wallpaperUrl && state.settings.wallpaperSource !== 'url') els.wallpaperUrl.value = '';
    updateWallpaperUi();
    if (previousSource === 'upload') {
      removeWallpaperAsset().catch(() => {});
    }
    return saveSettings();
  }

  async function applyBingDaily(options = {}) {
    const auto = !!options.auto;
    if (state.wallpaperBusy) return;
    if (!auto) {
      setWallpaperError('');
      setWallpaperBusy('bing');
    }
    const token = ++state.wallpaperLoadToken;
    try {
      const data = await fetchJson(BING_DAILY_ENDPOINT);
      const image = data && Array.isArray(data.images) ? data.images[0] : null;
      let url = '';
      if (image && image.url) {
        try {
          const parsed = new URL(image.url, 'https://www.bing.com/');
          if (parsed.protocol === 'https:' && /(^|\.)bing\.com$/i.test(parsed.hostname)) url = parsed.href;
        } catch (error) {
          url = '';
        }
      }
      if (!url) throw new Error('empty bing image');
      if (token !== state.wallpaperLoadToken) return;
      await preloadWallpaperImage(url, 15000);
      if (token !== state.wallpaperLoadToken) return;
      await commitRemoteWallpaper({
        wallpaperSource: 'bing',
        wallpaperBingUrl: url,
        wallpaperBingDate: String(image.enddate || todayKey()),
        wallpaperBingTitle: String(image.title || '').trim()
      }, url);
      setWallpaperError('');
      if (!auto) showToast('已设为必应每日一图');
    } catch (error) {
      if (token !== state.wallpaperLoadToken) return;
      if (!auto) setWallpaperError('必应每日一图获取失败，请检查网络后重试。');
      else if (!state.wallpaperShownUrl) setWallpaperError('必应每日一图暂时获取失败，稍后会自动重试。');
    } finally {
      if (!auto && token === state.wallpaperLoadToken) setWallpaperBusy(false);
    }
  }

  async function fetchAnimeWallpaperUrl() {
    for (const endpoint of ANIME_DAILY_ENDPOINTS) {
      try {
        const res = await fetchWithTimeout(endpoint, 8000, 'no-store');
        if (!res.ok) continue;
        const raw = (await res.text()).trim();
        let candidate = '';
        if (raw.startsWith('{')) {
          const parsed = JSON.parse(raw);
          candidate = String(parsed.imgurl || parsed.url || '').trim();
        } else {
          candidate = raw.split(/\s+/)[0] || '';
        }
        const safeUrl = normalizeWallpaperUrl(candidate);
        if (safeUrl && safeUrl.startsWith('https://')) return safeUrl;
      } catch (error) {
        /* try next anime wallpaper source */
      }
    }
    throw new Error('anime wallpaper unavailable');
  }

  async function applyAnimeDaily(options = {}) {
    const auto = !!options.auto;
    if (state.wallpaperBusy) return;
    if (!auto) {
      setWallpaperError('');
      setWallpaperBusy('anime');
    }
    const token = ++state.wallpaperLoadToken;
    try {
      const url = await fetchAnimeWallpaperUrl();
      if (token !== state.wallpaperLoadToken) return;
      await preloadWallpaperImage(url, 15000);
      if (token !== state.wallpaperLoadToken) return;
      await commitRemoteWallpaper({
        wallpaperSource: 'anime',
        wallpaperAnimeUrl: url,
        wallpaperAnimeDate: todayKey()
      }, url);
      setWallpaperError('');
      if (!auto) showToast('已切换到二次元每日壁纸');
    } catch (error) {
      if (token !== state.wallpaperLoadToken) return;
      if (!auto) setWallpaperError('二次元壁纸获取失败，请检查网络后重试。');
      else if (!state.wallpaperShownUrl) setWallpaperError('二次元壁纸暂时获取失败，稍后会自动重试。');
    } finally {
      if (!auto && token === state.wallpaperLoadToken) setWallpaperBusy(false);
    }
  }

  async function applyWallpaperUrl() {
    if (state.wallpaperBusy) return;
    const value = normalizeWallpaperUrl(els.wallpaperUrl.value);
    if (!value) {
      setWallpaperError('请输入有效的 http(s) 图片链接。');
      els.wallpaperUrl.focus();
      return;
    }
    setWallpaperError('');
    setWallpaperBusy('url');
    const token = ++state.wallpaperLoadToken;
    try {
      await preloadWallpaperImage(value, 15000);
      if (token !== state.wallpaperLoadToken) return;
      await commitRemoteWallpaper({ wallpaperSource: 'url', wallpaperUrl: value, wallpaperName: '' }, value);
      els.wallpaperUrl.value = value;
      setWallpaperError('');
      showToast('已应用图片链接');
    } catch (error) {
      if (token !== state.wallpaperLoadToken) return;
      setWallpaperError('图片加载失败，请检查链接是否可公开访问。');
    } finally {
      if (token === state.wallpaperLoadToken) setWallpaperBusy(false);
    }
  }

  async function handleWallpaperFile() {
    const file = els.wallpaperFile.files && els.wallpaperFile.files[0];
    els.wallpaperFile.value = '';
    if (!file || state.wallpaperBusy) return;
    setWallpaperError('');
    setWallpaperBusy('upload');
    const token = ++state.wallpaperLoadToken;
    let objectUrl = '';
    try {
      const processed = await processWallpaperFile(file);
      if (token !== state.wallpaperLoadToken) return;
      objectUrl = URL.createObjectURL(processed.blob);
      try {
        await preloadWallpaperImage(objectUrl, 15000);
      } catch (error) {
        throw wallpaperError('壁纸加载失败，请换一张图片试试。');
      }
      if (token !== state.wallpaperLoadToken) return;
      try {
        await writeWallpaperAsset({ ...processed, ts: Date.now() });
      } catch (error) {
        throw wallpaperError('本地壁纸保存失败，可能是浏览器存储空间不足。');
      }
      if (token !== state.wallpaperLoadToken) return;
      const previousObjectUrl = state.wallpaperObjectUrl;
      state.wallpaperObjectUrl = objectUrl;
      objectUrl = '';
      if (previousObjectUrl) URL.revokeObjectURL(previousObjectUrl);
      Object.assign(state.settings, { wallpaperSource: 'upload', wallpaperName: processed.name });
      showWallpaper(state.wallpaperObjectUrl);
      els.wallpaperUrl.value = '';
      updateWallpaperUi();
      await saveSettings();
      setWallpaperError('');
      showToast('壁纸已更新');
    } catch (error) {
      if (token === state.wallpaperLoadToken) {
        setWallpaperError(error && error.userFacing ? error.message : '壁纸处理失败，请换一张图片试试。');
      }
    } finally {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      if (token === state.wallpaperLoadToken) setWallpaperBusy(false);
    }
  }

  async function removeWallpaper() {
    if (state.wallpaperBusy || state.settings.wallpaperSource === 'none') return;
    setWallpaperError('');
    setWallpaperBusy('remove');
    const token = ++state.wallpaperLoadToken;
    try {
      try {
        await removeWallpaperAsset();
      } catch (error) {
        /* clearing the visible wallpaper still matters more than an orphaned blob */
      }
      if (token !== state.wallpaperLoadToken) return;
      const previousObjectUrl = state.wallpaperObjectUrl;
      state.wallpaperObjectUrl = '';
      if (previousObjectUrl) URL.revokeObjectURL(previousObjectUrl);
      Object.assign(state.settings, {
        wallpaperSource: 'none',
        wallpaperUrl: '',
        wallpaperName: '',
        wallpaperBingDate: '',
        wallpaperBingUrl: '',
        wallpaperBingTitle: '',
        wallpaperAnimeDate: '',
        wallpaperAnimeUrl: ''
      });
      els.wallpaperUrl.value = '';
      showWallpaper('');
      updateWallpaperUi();
      await saveSettings();
      setWallpaperError('');
      showToast('已恢复默认背景');
    } finally {
      if (token === state.wallpaperLoadToken) setWallpaperBusy(false);
    }
  }

  async function initWallpaper() {
    applyWallpaperLook();
    if (state.settings.wallpaperSource === 'url') {
      els.wallpaperUrl.value = state.settings.wallpaperUrl || '';
    }
    updateWallpaperUi();
    const source = state.settings.wallpaperSource;
    if (source === 'none') return;
    const token = ++state.wallpaperLoadToken;

    if (source === 'upload') {
      let objectUrl = '';
      try {
        const asset = await readWallpaperAsset();
        if (token !== state.wallpaperLoadToken) return;
        if (!asset || !(asset.blob instanceof Blob)) throw new Error('missing wallpaper asset');
        objectUrl = URL.createObjectURL(asset.blob);
        await preloadWallpaperImage(objectUrl, 15000);
        if (token !== state.wallpaperLoadToken) {
          URL.revokeObjectURL(objectUrl);
          return;
        }
        state.wallpaperObjectUrl = objectUrl;
        objectUrl = '';
        if (asset.name && asset.name !== state.settings.wallpaperName) {
          state.settings.wallpaperName = String(asset.name);
          saveSettings();
        }
        showWallpaper(state.wallpaperObjectUrl);
        updateWallpaperUi();
      } catch (error) {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        if (token !== state.wallpaperLoadToken) return;
        Object.assign(state.settings, { wallpaperSource: 'none', wallpaperName: '' });
        showWallpaper('');
        updateWallpaperUi();
        saveSettings();
        setWallpaperError('本地壁纸读取失败，已恢复默认背景，请重新上传。');
      }
      return;
    }

    if (source === 'url') {
      const url = normalizeWallpaperUrl(state.settings.wallpaperUrl);
      if (!url) {
        Object.assign(state.settings, { wallpaperSource: 'none', wallpaperUrl: '' });
        updateWallpaperUi();
        saveSettings();
        return;
      }
      try {
        await preloadWallpaperImage(url, 15000);
        if (token !== state.wallpaperLoadToken) return;
        showWallpaper(url);
        updateWallpaperUi();
      } catch (error) {
        if (token !== state.wallpaperLoadToken) return;
        setWallpaperError('壁纸加载失败，已暂时使用默认背景。');
      }
      return;
    }

    if (source === 'bing') {
      const cached = normalizeWallpaperUrl(state.settings.wallpaperBingUrl);
      let shown = false;
      if (cached) {
        try {
          await preloadWallpaperImage(cached, 15000);
          if (token !== state.wallpaperLoadToken) return;
          showWallpaper(cached);
          updateWallpaperUi();
          shown = true;
        } catch (error) {
          /* the cached URL may have expired; fetch a fresh image below */
        }
      }
      if (token !== state.wallpaperLoadToken) return;
      if (!shown || state.settings.wallpaperBingDate !== todayKey()) {
        applyBingDaily({ auto: true });
      }
      return;
    }

    if (source === 'anime') {
      const cached = normalizeWallpaperUrl(state.settings.wallpaperAnimeUrl);
      let shown = false;
      if (cached) {
        try {
          await preloadWallpaperImage(cached, 15000);
          if (token !== state.wallpaperLoadToken) return;
          showWallpaper(cached);
          updateWallpaperUi();
          shown = true;
        } catch (error) {
          /* cached URL unavailable; fetch a new one below */
        }
      }
      if (token !== state.wallpaperLoadToken) return;
      if (!shown || state.settings.wallpaperAnimeDate !== todayKey()) {
        applyAnimeDaily({ auto: true });
      }
    }
  }

  /* ---------- search engines ---------- */

  function currentEngine() {
    return ENGINES.find((engine) => engine.id === state.settings.engine) || ENGINES[0];
  }

  function applyEngine(id) {
    const engine = ENGINES.find((item) => item.id === id) || ENGINES[0];
    state.settings.engine = engine.id;
    els.engineName.textContent = engine.name;
    els.engineDot.style.background = engine.color;
    els.engineBtn.title = '切换搜索引擎（当前：' + engine.name + '）';
    $$('.engine-item', els.engineMenu).forEach((item) => {
      item.setAttribute('aria-selected', String(item.dataset.id === engine.id));
    });
  }

  function buildEngineMenu() {
    const fragment = document.createDocumentFragment();
    ENGINES.forEach((engine) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'engine-item';
      button.dataset.id = engine.id;
      button.setAttribute('role', 'option');

      const dot = document.createElement('span');
      dot.className = 'engine-dot';
      dot.style.background = engine.color;
      dot.setAttribute('aria-hidden', 'true');

      const name = document.createElement('span');
      name.textContent = engine.name;

      button.append(dot, name);
      button.addEventListener('click', () => {
        applyEngine(engine.id);
        saveSettings();
        closeEngineMenu();
        els.searchInput.focus();
      });
      fragment.appendChild(button);
    });
    els.engineMenu.appendChild(fragment);
  }

  function openEngineMenu(focusMenu) {
    if (state.engineMenuOpen) return;
    state.engineMenuOpen = true;
    els.engineMenu.hidden = false;
    els.engineBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => els.engineMenu.classList.add('open'));
    if (focusMenu) {
      window.setTimeout(() => {
        if (!state.engineMenuOpen) return;
        const selected = $('.engine-item[aria-selected="true"]', els.engineMenu) ||
          $('.engine-item', els.engineMenu);
        if (selected) selected.focus();
      }, 40);
    }
    document.addEventListener('click', onDocumentClickForMenu);
  }

  function onDocumentClickForMenu(event) {
    if (!els.engineMenu.contains(event.target) && !els.engineBtn.contains(event.target)) {
      closeEngineMenu();
    }
  }

  function closeEngineMenu(options) {
    const restoreFocus = !!(options && options.restoreFocus);
    if (!state.engineMenuOpen) {
      if (restoreFocus) els.engineBtn.focus();
      return;
    }
    state.engineMenuOpen = false;
    els.engineMenu.classList.remove('open');
    els.engineBtn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('click', onDocumentClickForMenu);
    window.setTimeout(() => {
      if (!state.engineMenuOpen) els.engineMenu.hidden = true;
    }, 190);
    if (restoreFocus) els.engineBtn.focus();
  }

  function submitSearch(openInNewTab) {
    const raw = els.searchInput.value.trim();
    if (!raw) {
      els.searchInput.focus();
      return;
    }

    let target = null;
    if (looksLikeUrl(raw)) target = normalizeUrl(raw);

    if (!target) {
      const engine = currentEngine();
      target = engine.url.replace('%s', encodeURIComponent(raw));
    }

    if (openInNewTab || state.settings.openInNewTab) {
      window.open(target, '_blank', 'noopener');
    } else {
      window.location.assign(target);
    }
  }

  /* ---------- paging ---------- */

  function getGridMetrics() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const columns = width <= 460 ? 3 : (width <= 720 ? 4 : 6);
    const rows = height >= 840 ? 3 : (height >= 640 ? 2 : 1);
    return { columns, rows, perPage: columns * rows };
  }

  function buildPager() {
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < state.pages; index += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'pager-dot';
      dot.dataset.page = String(index);
      dot.setAttribute('aria-label', '第 ' + (index + 1) + ' 页');
      fragment.appendChild(dot);
    }
    els.pagerDots.replaceChildren(fragment);
    els.pager.classList.toggle('is-single', state.pages <= 1);
    updatePager();
  }

  function updatePager() {
    $$('.pager-dot', els.pagerDots).forEach((dot, index) => {
      const active = index === state.pageIndex;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'page');
      else dot.removeAttribute('aria-current');
    });
    els.pagePrev.disabled = state.pages <= 1 || state.pageIndex <= 0;
    els.pageNext.disabled = state.pages <= 1 || state.pageIndex >= state.pages - 1;
    els.pageStatus.textContent = '第 ' + (state.pageIndex + 1) + ' 页，共 ' + state.pages + ' 页';
  }

  function observePages() {
    if (!('IntersectionObserver' in window)) return;
    if (pageObserver) pageObserver.disconnect();
    pageObserver = new IntersectionObserver((entries) => {
      let best = null;
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          if (!best || entry.intersectionRatio > best.intersectionRatio) best = entry;
        }
      });
      if (!best) return;
      const index = Number(best.target.dataset.page);
      if (index !== state.pageIndex) {
        state.pageIndex = index;
        updatePager();
        colorizeVisiblePage();
      }
    }, { root: els.gridViewport, threshold: [0.55, 0.8] });
    $$('.grid-page', els.grid).forEach((page) => pageObserver.observe(page));
  }

  function scrollToPage(index, smooth) {
    const target = clamp(index, 0, state.pages - 1);
    state.pageIndex = target;
    updatePager();
    const left = target * els.gridViewport.clientWidth;
    if (smooth) {
      els.gridViewport.scrollTo({ left, behavior: 'smooth' });
    } else {
      els.gridViewport.scrollLeft = left;
    }
    colorizeVisiblePage();
  }

  /* ---------- quick links ---------- */

  function renderLinks(options) {
    const opts = options || {};
    const oldPerPage = state.perPage || getGridMetrics().perPage;
    const metrics = getGridMetrics();
    const newPerPage = metrics.perPage;

    let target = state.pageIndex;
    if (Number.isInteger(opts.page)) {
      target = opts.page;
    } else if (opts.newId) {
      const index = state.links.findIndex((link) => link.id === opts.newId);
      if (index >= 0) target = Math.floor(index / newPerPage);
    } else if (oldPerPage !== newPerPage) {
      target = Math.floor((state.pageIndex * oldPerPage) / newPerPage);
    }

    state.perPage = newPerPage;
    els.grid.style.setProperty('--cols', String(metrics.columns));
    const pages = Math.max(1, Math.ceil(state.links.length / newPerPage));
    state.pages = pages;
    state.pageIndex = clamp(target, 0, pages - 1);

    const fragment = document.createDocumentFragment();
    for (let pageIndex = 0; pageIndex < pages; pageIndex += 1) {
      const page = document.createElement('div');
      page.className = 'grid-page';
      page.dataset.page = String(pageIndex);

      if (!state.links.length) {
        page.appendChild(createEmptyAddTile());
      } else {
        const start = pageIndex * newPerPage;
        state.links.slice(start, start + newPerPage).forEach((link, itemIndex) => {
          page.appendChild(createTile(link, itemIndex, opts.newId === link.id));
        });
      }
      fragment.appendChild(page);
    }

    els.grid.replaceChildren(fragment);
    applyEditingState();
    buildPager();
    observePages();

    if (opts.animate) {
      els.grid.classList.add('entering');
      if (enteringTimer) clearTimeout(enteringTimer);
      enteringTimer = window.setTimeout(() => els.grid.classList.remove('entering'), 1400);
    }

    els.gridViewport.scrollLeft = state.pageIndex * els.gridViewport.clientWidth;
    colorizeVisiblePage();
  }

  function createTile(link, index, isNew) {
    const tile = document.createElement('div');
    tile.className = 'tile' + (isNew ? ' is-new' : '');
    tile.dataset.id = link.id;
    tile.style.setProperty('--i', index);
    tile.draggable = state.editing;

    const anchor = document.createElement('a');
    anchor.className = 'link';
    anchor.href = link.url;
    anchor.draggable = false;
    anchor.target = state.settings.openInNewTab ? '_blank' : '_self';
    anchor.rel = state.settings.openInNewTab ? 'noopener' : '';
    anchor.setAttribute('aria-label', link.title);

    const iconBox = document.createElement('span');
    iconBox.className = 'icon-box';
    applyPalette(iconBox, makePalette(hashHue(link.title), 38, 45));

    const plate = document.createElement('span');
    plate.className = 'icon-plate';

    const mono = document.createElement('span');
    mono.className = 'mono-fallback';
    mono.textContent = firstChar(link.title);
    mono.setAttribute('aria-hidden', 'true');

    const favicon = document.createElement('img');
    favicon.className = 'fav-icon';
    favicon.alt = '';
    favicon.decoding = 'async';
    favicon.setAttribute('aria-hidden', 'true');

    plate.append(mono, favicon);
    iconBox.appendChild(plate);

    const label = document.createElement('span');
    label.className = 'link-label';
    label.textContent = link.title;

    anchor.append(iconBox, label);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'unlink';
    remove.title = '删除';
    remove.setAttribute('aria-label', '删除 ' + link.title);
    remove.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>';
    remove.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      deleteLink(link.id);
    });

    tile.append(anchor, remove);
    return tile;
  }

  function createEmptyAddTile() {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tile-add empty-add';
    button.setAttribute('aria-label', '添加第一个快捷方式');
    button.innerHTML =
      '<span class="add-icon"><svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg></span>' +
      '<span class="link-label">添加第一个快捷方式</span>';
    button.addEventListener('click', () => openLinkModal());
    return button;
  }

  function applyEditingState() {
    els.gridViewport.classList.toggle('editing', state.editing);
    els.editToggle.setAttribute('aria-pressed', String(state.editing));
    els.editLabel.textContent = state.editing ? '完成' : '整理';
    $$('.tile[data-id]', els.grid).forEach((tile) => {
      tile.draggable = state.editing;
    });
  }

  function toggleEditing() {
    state.editing = !state.editing;
    applyEditingState();
    if (state.editing) {
      showToast('拖动排序 · 点击图标编辑 · 点 × 删除', null, null, 4600);
    }
  }

  function openLinkModal(id) {
    state.editingId = id || null;
    const link = id ? state.links.find((item) => item.id === id) : null;

    els.modalTitle.textContent = link ? '编辑快捷方式' : '添加快捷方式';
    els.modalError.hidden = true;
    els.modalError.textContent = '';
    els.linkForm.reset();
    els.linkTitle.value = link ? link.title : '';
    els.linkUrl.value = link ? link.url : '';
    state.modalOpener = document.activeElement;

    if (!els.linkModal.open) els.linkModal.showModal();

    window.setTimeout(() => {
      els.linkTitle.focus();
      els.linkTitle.select();
    }, 40);
  }

  function showModalError(message, field) {
    els.modalError.textContent = message;
    els.modalError.hidden = false;
    if (field) field.focus();
  }

  function saveLinkFromForm(event) {
    event.preventDefault();

    const rawUrl = els.linkUrl.value.trim();
    const url = normalizeUrl(rawUrl);
    if (!url) {
      showModalError('请输入有效的网址，例如 zhihu.com', els.linkUrl);
      return;
    }

    const duplicate = state.links.find((item) => item.url === url && item.id !== state.editingId);
    if (duplicate) {
      showModalError('这个网址已经在列表里了。', els.linkUrl);
      return;
    }

    const title = (els.linkTitle.value.trim() || hostLabel(url)).slice(0, 40);
    const existing = state.editingId
      ? state.links.find((item) => item.id === state.editingId)
      : null;

    let newId;
    if (existing) {
      existing.title = title;
      existing.url = url;
      newId = existing.id;
    } else {
      const item = { id: makeId(), title, url };
      state.links.push(item);
      newId = item.id;
    }

    saveLinks();
    renderLinks({ newId });
    els.linkModal.close('save');
    showToast(existing ? '已保存' : '已添加');
  }

  function deleteLink(id) {
    const index = state.links.findIndex((item) => item.id === id);
    if (index < 0) return;

    const item = state.links[index];
    state.links.splice(index, 1);
    renderLinks();
    saveLinks();

    showToast('已删除「' + truncate(item.title, 16) + '」', '撤销', () => {
      if (state.links.some((link) => link.id === item.id)) return;
      state.links.splice(Math.min(index, state.links.length), 0, item);
      renderLinks({ newId: item.id });
      saveLinks();
    }, 5200);
  }

  function restoreDefaultLinks() {
    if (!window.confirm('恢复为默认的 6 个快捷方式？当前列表会被替换。')) return;
    state.links = DEFAULT_LINKS.map((link) => ({
      id: makeId(),
      title: link.title,
      url: link.url
    }));
    state.pageIndex = 0;
    renderLinks({ animate: true, page: 0 });
    saveLinks();
    showToast('已恢复默认列表');
  }

  function clearLinks() {
    if (!state.links.length) {
      showToast('列表已经是空的');
      return;
    }
    if (!window.confirm('清空所有快捷方式？此操作无法撤销。')) return;
    state.links = [];
    state.pageIndex = 0;
    renderLinks({ page: 0 });
    saveLinks();
    showToast('已清空');
  }

  /* ---------- bookmark import picker ---------- */

  function collectBookmarkGroups(tree) {
    const roots = (tree && tree[0] && tree[0].children) || [];
    const existing = new Set(state.links.map((link) => link.url));
    const groups = [];

    roots.forEach((root) => {
      const items = [];
      const walk = (nodes, path) => {
        nodes.forEach((node) => {
          if (node.url) {
            if (!/^https?:\/\//i.test(node.url)) return;
            const url = normalizeUrl(node.url);
            if (!url) return;
            const title = ((node.title || '').trim() || hostLabel(url)).slice(0, 80);
            items.push({
              bookmarkId: node.id,
              title,
              url,
              host: hostLabel(url),
              path: path.join(' / '),
              duplicate: existing.has(url)
            });
            return;
          }
          const nextPath = node.title ? path.concat(node.title) : path;
          if (node.children && node.children.length) walk(node.children, nextPath);
        });
      };
      walk(root.children || [], []);
      if (items.length) {
        groups.push({ id: root.id, name: root.title || '收藏夹', items });
      }
    });

    return groups;
  }

  function renderImportGroups(groups) {
    state.importGroups = groups;
    state.importMap = new Map();
    const fragment = document.createDocumentFragment();

    groups.forEach((group) => {
      const section = document.createElement('section');
      section.className = 'import-group';
      section.dataset.groupId = group.id;

      const head = document.createElement('div');
      head.className = 'import-group-head';
      const label = document.createElement('label');
      const groupCheck = document.createElement('input');
      groupCheck.type = 'checkbox';
      groupCheck.className = 'import-group-check';
      groupCheck.setAttribute('aria-label', '选择「' + group.name + '」中所有可导入项');
      groupCheck.disabled = !group.items.some((item) => !item.duplicate);
      const name = document.createElement('span');
      name.textContent = group.name;
      const count = document.createElement('span');
      count.className = 'count';
      count.textContent = group.items.length + ' 个';
      label.append(groupCheck, name, count);
      head.appendChild(label);

      const body = document.createElement('div');
      body.className = 'import-items';

      group.items.forEach((item) => {
        state.importMap.set(item.bookmarkId, item);

        const row = document.createElement('label');
        row.className = 'import-item' + (item.duplicate ? ' is-duplicate' : '');
        row.dataset.search = (item.title + ' ' + item.host + ' ' + item.path).toLowerCase();

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.dataset.bookmarkId = item.bookmarkId;
        checkbox.disabled = item.duplicate;
        checkbox.setAttribute('aria-label', (item.duplicate ? '已添加：' : '选择：') + item.title);
        checkbox.addEventListener('change', refreshImportSelection);

        const text = document.createElement('span');
        text.className = 'import-text';
        const title = document.createElement('span');
        title.className = 'import-title';
        title.textContent = item.title;
        const sub = document.createElement('span');
        sub.className = 'import-sub';
        sub.textContent = item.host + (item.path ? ' · ' + item.path : '');
        text.append(title, sub);

        row.append(checkbox, text);

        if (item.duplicate) {
          const badge = document.createElement('span');
          badge.className = 'import-badge';
          badge.textContent = '已添加';
          row.appendChild(badge);
        }

        body.appendChild(row);
      });

      groupCheck.addEventListener('change', () => {
        $$('.import-item:not(.is-hidden) input:not(:disabled)', section)
          .forEach((checkbox) => {
            checkbox.checked = groupCheck.checked;
          });
        refreshImportSelection();
      });

      section.append(head, body);
      fragment.appendChild(section);
    });

    els.importList.replaceChildren(fragment);

    const empty = document.createElement('p');
    empty.className = 'import-empty';
    empty.id = 'import-empty';
    empty.textContent = '没有匹配的收藏';
    empty.hidden = true;
    els.importList.appendChild(empty);

    refreshImportSelection();
  }

  function refreshImportSelection() {
    let selected = 0;
    $$('.import-group', els.importList).forEach((section) => {
      const groupCheck = $('.import-group-check', section);
      const visibleChecks = $$('.import-item:not(.is-hidden) input[type="checkbox"]:not(:disabled)', section);
      const checkedVisible = visibleChecks.filter((checkbox) => checkbox.checked);

      if (visibleChecks.length) {
        groupCheck.disabled = false;
        groupCheck.checked = checkedVisible.length === visibleChecks.length;
        groupCheck.indeterminate = checkedVisible.length > 0 && checkedVisible.length < visibleChecks.length;
      } else {
        groupCheck.checked = false;
        groupCheck.indeterminate = false;
        groupCheck.disabled = true;
      }
    });

    selected = $$('.import-item input[type="checkbox"]:checked:not(:disabled)', els.importList).length;
    els.importCount.textContent = '已选 ' + selected + ' 个';
    els.importConfirm.disabled = selected === 0;
  }

  function filterImportList() {
    const query = els.importFilter.value.trim().toLowerCase();
    $$('.import-group', els.importList).forEach((section) => {
      let visible = 0;
      $$('.import-item', section).forEach((item) => {
        const match = !query || item.dataset.search.includes(query);
        item.classList.toggle('is-hidden', !match);
        if (match) visible += 1;
      });
      section.classList.toggle('is-hidden', visible === 0);
    });

    const empty = $('#import-empty', els.importList);
    const anyVisible = $$('.import-item:not(.is-hidden)', els.importList).length > 0;
    if (empty) empty.hidden = anyVisible;
    refreshImportSelection();
  }

  function setImportChecks(checked) {
    $$('.import-item input[type="checkbox"]:not(:disabled)', els.importList)
      .forEach((checkbox) => {
        checkbox.checked = checked;
      });
    refreshImportSelection();
  }

  function openImportPicker() {
    if (els.importModal.open || state.importRequesting) return;
    if (typeof chrome === 'undefined' || !chrome.permissions) {
      showToast('此功能需要在浏览器扩展中使用');
      return;
    }

    const run = async () => {
      try {
        let granted = false;
        try {
          granted = await chrome.permissions.request({ permissions: ['bookmarks'] });
        } catch (error) {
          granted = false;
        }
        if (!granted) {
          showToast('未获得收藏夹权限，请在提示中允许后重试');
          return;
        }
        if (!chrome.bookmarks || typeof chrome.bookmarks.getTree !== 'function') {
          showToast('收藏夹接口还没就绪，请重新加载扩展');
          return;
        }

        try {
          const tree = await chrome.bookmarks.getTree();
          const groups = collectBookmarkGroups(tree);
          const selectable = groups.reduce((sum, group) => {
            return sum + group.items.filter((item) => !item.duplicate).length;
          }, 0);

          if (!selectable) {
            showToast(groups.length ? '收藏夹里的网址都已在列表里' : '收藏夹里还没有可导入的网址');
            return;
          }

          state.importOpener = document.activeElement;
          els.importFilter.value = '';
          state.importGroups = groups;
          renderImportGroups(groups);
          els.importModal.showModal();
          window.setTimeout(() => els.importFilter.focus(), 40);
        } catch (error) {
          showToast('读取收藏夹失败，请稍后再试');
        }
      } finally {
        state.importRequesting = false;
      }
    };

    state.importRequesting = true;
    run();
  }

  function confirmImport() {
    const selectedUrls = new Set(state.links.map((link) => link.url));
    const additions = [];

    $$('.import-item input[type="checkbox"]:checked:not(:disabled)', els.importList)
      .forEach((checkbox) => {
        const item = state.importMap.get(checkbox.dataset.bookmarkId);
        if (!item) return;
        const url = normalizeUrl(item.url);
        if (!url || selectedUrls.has(url)) return;
        selectedUrls.add(url);
        additions.push({
          id: makeId(),
          title: (item.title || hostLabel(url)).slice(0, 40),
          url
        });
      });

    if (!additions.length) {
      showToast('没有可导入的新站点');
      return;
    }

    state.links.push(...additions);
    saveLinks();
    els.importModal.close('imported');
    renderLinks({ newId: additions[0].id });
    showToast('已导入 ' + additions.length + ' 个快捷方式');
  }

  function closeImportPicker() {
    if (els.importModal.open) els.importModal.close('cancel');
  }

  /* ---------- toast ---------- */

  function showToast(text, actionLabel, action, duration) {
    if (toastTimer) clearTimeout(toastTimer);
    els.toastText.textContent = text;

    toastAction = typeof action === 'function' ? action : null;
    if (actionLabel && toastAction) {
      els.toastAction.hidden = false;
      els.toastAction.textContent = actionLabel;
    } else {
      els.toastAction.hidden = true;
      els.toastAction.textContent = '撤销';
    }

    els.toast.classList.add('show');
    toastTimer = window.setTimeout(hideToast, duration || 4200);
  }

  function hideToast() {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    els.toast.classList.remove('show');
    toastAction = null;
  }

  function runToastAction() {
    const action = toastAction;
    hideToast();
    if (action) action();
  }

  /* ---------- drawer ---------- */

  function openDrawer() {
    if (state.drawerOpen) return;
    state.drawerOpen = true;
    state.drawerOpener = document.activeElement;
    document.body.classList.add('drawer-open');
    els.page.inert = true;
    els.settingsBtn.inert = true;
    els.drawer.inert = false;
    els.drawer.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => els.drawerClose.focus(), 40);
  }

  function closeDrawer() {
    if (!state.drawerOpen) return;
    state.drawerOpen = false;
    document.body.classList.remove('drawer-open');
    els.page.inert = false;
    els.settingsBtn.inert = false;
    els.drawer.inert = true;
    els.drawer.setAttribute('aria-hidden', 'true');
    if (state.drawerOpener && state.drawerOpener.focus) {
      state.drawerOpener.focus();
    } else {
      els.settingsBtn.focus();
    }
  }

  function keepFocusInDrawer(event) {
    if (event.key !== 'Tab') return;
    const items = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', els.drawer)
      .filter((element) => !element.disabled && !element.closest('[inert]') && element.offsetParent !== null);
    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- drag & drop ---------- */

  function snapshotTiles() {
    const map = new Map();
    $$('.tile', els.grid).forEach((tile) => map.set(tile, tile.getBoundingClientRect()));
    return map;
  }

  function flipTiles(previous) {
    $$('.tile', els.grid).forEach((tile) => {
      const before = previous.get(tile);
      if (!before) return;
      const after = tile.getBoundingClientRect();
      const dx = before.left - after.left;
      const dy = before.top - after.top;
      if (!dx && !dy) return;
      tile.animate(
        [
          { transform: 'translate(' + dx + 'px, ' + dy + 'px)' },
          { transform: 'none' }
        ],
        { duration: 180, easing: 'cubic-bezier(0.22, 0.8, 0.28, 1)' }
      );
    });
  }

  function bindDragAndDrop() {
    let dragging = null;
    let lastTarget = null;

    els.grid.addEventListener('dragstart', (event) => {
      const tile = event.target.closest('.tile[data-id]');
      if (!state.editing || !tile) {
        event.preventDefault();
        return;
      }
      dragging = tile;
      lastTarget = null;
      tile.classList.add('dragging');
      event.dataTransfer.effectAllowed = 'move';
      try {
        event.dataTransfer.setData('text/plain', tile.dataset.id);
      } catch (error) {
        /* ignore */
      }
    });

    els.grid.addEventListener('dragover', (event) => {
      if (!state.editing || !dragging) return;
      event.preventDefault();

      const over = event.target.closest('.tile[data-id]');
      if (!over || over === dragging || over === lastTarget) return;
      if (over.parentElement !== dragging.parentElement) return;

      lastTarget = over;
      const previous = snapshotTiles();
      const overRect = over.getBoundingClientRect();
      const dragRect = dragging.getBoundingClientRect();
      const sameRow = Math.abs((overRect.top + overRect.height / 2) - (dragRect.top + dragRect.height / 2)) < overRect.height / 2;
      const before = sameRow
        ? event.clientX < overRect.left + overRect.width / 2
        : event.clientY < overRect.top + overRect.height / 2;

      els.grid.insertBefore(dragging, before ? over : over.nextSibling);
      flipTiles(previous);
    });

    els.grid.addEventListener('drop', (event) => {
      if (state.editing) event.preventDefault();
    });

    els.grid.addEventListener('dragend', () => {
      if (!dragging) return;
      dragging.classList.remove('dragging');
      dragging = null;
      lastTarget = null;

      const order = $$('.tile[data-id]', els.grid).map((tile) => tile.dataset.id);
      state.links.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      saveLinks();

      state.justDragged = true;
      window.setTimeout(() => {
        state.justDragged = false;
      }, 220);
    });
  }

  /* ---------- events ---------- */

  function bindEvents() {
    els.searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      submitSearch(false);
    });

    els.searchInput.addEventListener('keydown', (event) => {
      if (event.isComposing) return;
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        submitSearch(true);
      }
      if (event.key === 'Escape') {
        if (els.searchInput.value) {
          els.searchInput.value = '';
        } else {
          els.searchInput.blur();
        }
      }
    });

    els.engineBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      if (state.engineMenuOpen) closeEngineMenu();
      else openEngineMenu(false);
    });

    els.engineBtn.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openEngineMenu(true);
      }
    });

    els.engineMenu.addEventListener('click', (event) => event.stopPropagation());
    els.engineMenu.addEventListener('keydown', (event) => {
      const items = $$('.engine-item', els.engineMenu);
      const index = items.indexOf(document.activeElement);

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        items[(index + 1) % items.length].focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        items[(index - 1 + items.length) % items.length].focus();
      } else if (event.key === 'Home') {
        event.preventDefault();
        items[0].focus();
      } else if (event.key === 'End') {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closeEngineMenu({ restoreFocus: true });
      }
    });

    els.editToggle.addEventListener('click', toggleEditing);
    els.addLink.addEventListener('click', () => openLinkModal());

    els.grid.addEventListener('click', (event) => {
      if (!state.editing || state.justDragged) return;
      const tile = event.target.closest('.tile[data-id]');
      if (!tile) return;
      if (event.target.closest('.unlink')) return;
      event.preventDefault();
      openLinkModal(tile.dataset.id);
    });

    els.linkForm.addEventListener('submit', saveLinkFromForm);
    els.modalCancel.addEventListener('click', () => els.linkModal.close('cancel'));

    els.linkModal.addEventListener('click', (event) => {
      if (event.target === els.linkModal) els.linkModal.close('cancel');
    });

    els.linkModal.addEventListener('close', () => {
      state.editingId = null;
      const opener = state.modalOpener;
      state.modalOpener = null;
      if (opener && opener.isConnected && typeof opener.focus === 'function') {
        opener.focus();
      } else {
        els.searchInput.focus();
      }
    });

    els.settingsBtn.addEventListener('click', openDrawer);
    els.drawerClose.addEventListener('click', closeDrawer);
    els.scrim.addEventListener('click', closeDrawer);
    els.drawer.addEventListener('keydown', keepFocusInDrawer);

    $$('[data-theme-choice]').forEach((button) => {
      button.addEventListener('click', () => chooseTheme(button.dataset.themeChoice));
    });

    $$('[data-clock-align]').forEach((button) => {
      button.addEventListener('click', () => chooseClockAlign(button.dataset.clockAlign));
    });

    $$('[data-open-mode]').forEach((button) => {
      button.addEventListener('click', () => chooseOpenMode(button.dataset.openMode));
    });

    els.weatherApply.addEventListener('click', applyWeatherCity);
    els.weatherCities.addEventListener('click', (event) => {
      const button = event.target.closest('[data-city-choice]');
      if (!button) return;
      els.weatherCity.value = button.dataset.cityChoice || '';
      applyWeatherCity();
    });
    els.weatherToggle.addEventListener('click', toggleWeather);
    els.secondsToggle.addEventListener('click', toggleSeconds);
    els.quoteToggle.addEventListener('click', toggleQuoteOnline);
    els.quote.addEventListener('click', nextQuote);
    els.weatherCity.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        applyWeatherCity();
      }
    });

    els.wallpaperUpload.addEventListener('click', () => els.wallpaperFile.click());
    els.wallpaperFile.addEventListener('change', handleWallpaperFile);
    els.wallpaperBing.addEventListener('click', () => applyBingDaily());
    els.wallpaperAnime.addEventListener('click', () => applyAnimeDaily());
    els.wallpaperRemove.addEventListener('click', removeWallpaper);
    els.wallpaperUrlApply.addEventListener('click', applyWallpaperUrl);
    els.wallpaperUrl.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        applyWallpaperUrl();
      }
    });
    els.wallpaperBlur.addEventListener('input', () => {
      state.settings.wallpaperBlur = wallpaperClamp(els.wallpaperBlur.value, 0, 24, DEFAULT_SETTINGS.wallpaperBlur);
      applyWallpaperLook();
    });
    els.wallpaperBlur.addEventListener('change', saveSettings);
    els.wallpaperMask.addEventListener('input', () => {
      state.settings.wallpaperMask = wallpaperClamp(els.wallpaperMask.value, 0, 80, DEFAULT_SETTINGS.wallpaperMask);
      applyWallpaperLook();
    });
    els.wallpaperMask.addEventListener('change', saveSettings);
    els.wallpaperMaskSeg.addEventListener('click', (event) => {
      const button = event.target.closest('[data-wallpaper-tone]');
      if (!button || !WALLPAPER_TONES.includes(button.dataset.wallpaperTone)) return;
      state.settings.wallpaperTone = button.dataset.wallpaperTone;
      applyWallpaperLook();
      saveSettings();
    });

    els.importBookmarks.addEventListener('click', openImportPicker);
    els.restoreLinks.addEventListener('click', restoreDefaultLinks);
    els.clearLinks.addEventListener('click', clearLinks);
    els.palettePicker.addEventListener('click', (event) => {
      const button = event.target.closest('[data-palette-choice]');
      if (button) choosePalette(button.dataset.paletteChoice);
    });
    els.clearCache.addEventListener('click', clearAllCaches);
    els.checkUpdate.addEventListener('click', checkForUpdates);

    els.toastAction.addEventListener('click', runToastAction);

    els.pagePrev.addEventListener('click', () => scrollToPage(state.pageIndex - 1, true));
    els.pageNext.addEventListener('click', () => scrollToPage(state.pageIndex + 1, true));
    els.pagerDots.addEventListener('click', (event) => {
      const dot = event.target.closest('.pager-dot');
      if (dot) scrollToPage(Number(dot.dataset.page), true);
    });

    els.gridViewport.addEventListener('scroll', () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        const width = els.gridViewport.clientWidth;
        if (!width) return;
        const index = clamp(Math.round(els.gridViewport.scrollLeft / width), 0, state.pages - 1);
        if (index !== state.pageIndex) {
          state.pageIndex = index;
          updatePager();
          colorizeVisiblePage();
        }
      }, 120);
    }, { passive: true });

    els.importFilter.addEventListener('input', filterImportList);
    els.importSelectAll.addEventListener('click', () => setImportChecks(true));
    els.importSelectNone.addEventListener('click', () => setImportChecks(false));
    els.importConfirm.addEventListener('click', confirmImport);
    els.importClose.addEventListener('click', closeImportPicker);
    els.importCancel.addEventListener('click', closeImportPicker);

    els.importModal.addEventListener('click', (event) => {
      if (event.target === els.importModal) closeImportPicker();
    });

    els.importModal.addEventListener('close', () => {
      state.importGroups = [];
      state.importMap = new Map();
      els.importList.replaceChildren();
      els.importFilter.value = '';
      els.importCount.textContent = '已选 0 个';
      els.importConfirm.disabled = true;
      const opener = state.importOpener;
      state.importOpener = null;
      if (opener && opener.isConnected && typeof opener.focus === 'function') {
        opener.focus();
      } else {
        els.settingsBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const metrics = getGridMetrics();
        if (metrics.perPage !== state.perPage) {
          renderLinks({
            page: Math.floor((state.pageIndex * state.perPage) / metrics.perPage)
          });
        } else {
          els.gridViewport.scrollLeft = state.pageIndex * els.gridViewport.clientWidth;
          colorizeVisiblePage();
        }
      }, 120);
    });

    document.addEventListener('keydown', (event) => {
      if (event.isComposing) return;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        if (!state.drawerOpen && !els.linkModal.open && !els.importModal.open) {
          event.preventDefault();
          els.searchInput.focus();
          els.searchInput.select();
        }
        return;
      }

      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        if (!isTypingTarget(event.target) && !state.drawerOpen && !els.linkModal.open && !els.importModal.open) {
          event.preventDefault();
          els.searchInput.focus();
        }
        return;
      }

      if (event.key === 'Escape') {
        if (els.importModal.open) return;
        if (state.drawerOpen) {
          closeDrawer();
          return;
        }
        if (state.engineMenuOpen) {
          closeEngineMenu({ restoreFocus: true });
        }
        return;
      }

      if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') &&
          !event.ctrlKey && !event.metaKey && !event.altKey &&
          !isTypingTarget(event.target) && !state.drawerOpen &&
          !els.linkModal.open && !els.importModal.open && !state.engineMenuOpen) {
        if (state.pages > 1) {
          event.preventDefault();
          scrollToPage(state.pageIndex + (event.key === 'ArrowRight' ? 1 : -1), true);
        }
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopClock();
      } else {
        startClock();
      }
    });

    bindDragAndDrop();
  }

  /* ---------- init ---------- */

  function cacheDom() {
    els = {
      page: $('#page'),
      hero: $('#hero'),
      quick: $('.quick'),
      clock: $('#clock'),
      clockH1: $('#clock-h1'),
      clockH2: $('#clock-h2'),
      clockM1: $('#clock-m1'),
      clockM2: $('#clock-m2'),
      clockS1: $('#clock-s1'),
      clockS2: $('#clock-s2'),
      clockSeconds: $('#clock-seconds'),
      greetIconUse: $('#greet-icon-use'),
      greeting: $('#greeting'),
      dateline: $('#dateline'),
      weather: $('#weather'),
      weatherIconUse: $('#weather-icon-use'),
      weatherText: $('#weather-text'),
      quote: $('#quote'),
      quoteText: $('#quote-text'),
      quoteFrom: $('#quote-from'),
      searchForm: $('#search-form'),
      searchInput: $('#search-input'),
      searchGo: $('#search-go'),
      engineBtn: $('#engine-btn'),
      engineName: $('#engine-name'),
      engineDot: $('#engine-dot'),
      engineMenu: $('#engine-menu'),
      gridViewport: $('#grid-viewport'),
      grid: $('#grid'),
      pager: $('#pager'),
      pagerDots: $('#pager-dots'),
      pagePrev: $('#page-prev'),
      pageNext: $('#page-next'),
      pageStatus: $('#page-status'),
      editToggle: $('#edit-toggle'),
      editLabel: $('#edit-toggle-label'),
      addLink: $('#add-link'),
      settingsBtn: $('#settings-btn'),
      scrim: $('#scrim'),
      drawer: $('#drawer'),
      drawerClose: $('#drawer-close'),
      weatherCity: $('#weather-city'),
      weatherCities: $('#weather-cities'),
      weatherApply: $('#weather-apply'),
      weatherToggle: $('#weather-toggle'),
      weatherState: $('#weather-state'),
      secondsToggle: $('#seconds-toggle'),
      secondsState: $('#seconds-state'),
      quoteToggle: $('#quote-toggle'),
      quoteState: $('#quote-state'),
      wallpaper: $('#wallpaper'),
      wallpaperLayer: $('#wallpaper-layer'),
      wallpaperMeta: $('#wallpaper-meta'),
      wallpaperSub: $('#wallpaper-sub'),
      wallpaperSwatch: $('#wallpaper-swatch'),
      wallpaperUpload: $('#wallpaper-upload'),
      wallpaperBing: $('#wallpaper-bing'),
      wallpaperBingLabel: $('#wallpaper-bing .wallpaper-action-label'),
      wallpaperAnime: $('#wallpaper-anime'),
      wallpaperAnimeLabel: $('#wallpaper-anime .wallpaper-action-label'),
      wallpaperRemove: $('#wallpaper-remove'),
      wallpaperFile: $('#wallpaper-file'),
      wallpaperUrl: $('#wallpaper-url'),
      wallpaperUrlApply: $('#wallpaper-url-apply'),
      wallpaperError: $('#wallpaper-error'),
      wallpaperControls: $('#wallpaper-controls'),
      wallpaperBlur: $('#wallpaper-blur'),
      wallpaperBlurValue: $('#wallpaper-blur-value'),
      wallpaperMask: $('#wallpaper-mask'),
      wallpaperMaskValue: $('#wallpaper-mask-value'),
      wallpaperMaskSeg: $('#wallpaper-mask-seg'),
      importBookmarks: $('#import-bookmarks'),
      restoreLinks: $('#restore-links'),
      clearLinks: $('#clear-links'),
      palettePicker: $('#palette-picker'),
      clearCache: $('#clear-cache'),
      checkUpdate: $('#check-update'),
      updateStatus: $('#update-status'),
      linkModal: $('#link-modal'),
      linkForm: $('#link-form'),
      linkTitle: $('#link-title'),
      linkUrl: $('#link-url'),
      modalTitle: $('#modal-title'),
      modalError: $('#modal-error'),
      modalCancel: $('#modal-cancel'),
      importModal: $('#import-modal'),
      importList: $('#import-list'),
      importFilter: $('#import-filter'),
      importSelectAll: $('#import-select-all'),
      importSelectNone: $('#import-select-none'),
      importCount: $('#import-count'),
      importConfirm: $('#import-confirm'),
      importClose: $('#import-close'),
      importCancel: $('#import-cancel'),
      toast: $('#toast'),
      toastText: $('#toast-text'),
      toastAction: $('#toast-action')
    };
  }

  async function init() {
    cacheDom();

    const storedSettings = await storageGet('settings');
    state.settings = Object.assign({}, DEFAULT_SETTINGS, storedSettings || {});
    if (!THEMES.includes(state.settings.theme)) state.settings.theme = DEFAULT_SETTINGS.theme;
    if (!PALETTES.includes(state.settings.palette)) state.settings.palette = DEFAULT_SETTINGS.palette;
    if (!CLOCK_ALIGNS.includes(state.settings.clockAlign)) state.settings.clockAlign = DEFAULT_SETTINGS.clockAlign;
    if (typeof state.settings.weatherEnabled !== 'boolean') state.settings.weatherEnabled = DEFAULT_SETTINGS.weatherEnabled;
    if (typeof state.settings.weatherCity !== 'string') state.settings.weatherCity = DEFAULT_SETTINGS.weatherCity;
    if (typeof state.settings.showSeconds !== 'boolean') state.settings.showSeconds = DEFAULT_SETTINGS.showSeconds;
    if (typeof state.settings.quoteOnline !== 'boolean') state.settings.quoteOnline = DEFAULT_SETTINGS.quoteOnline;
    if (typeof state.settings.openInNewTab !== 'boolean') state.settings.openInNewTab = DEFAULT_SETTINGS.openInNewTab;
    if (!WALLPAPER_SOURCES.includes(state.settings.wallpaperSource)) state.settings.wallpaperSource = DEFAULT_SETTINGS.wallpaperSource;
    if (!WALLPAPER_TONES.includes(state.settings.wallpaperTone)) state.settings.wallpaperTone = DEFAULT_SETTINGS.wallpaperTone;
    state.settings.wallpaperBlur = wallpaperClamp(state.settings.wallpaperBlur, 0, 24, DEFAULT_SETTINGS.wallpaperBlur);
    state.settings.wallpaperMask = wallpaperClamp(state.settings.wallpaperMask, 0, 80, DEFAULT_SETTINGS.wallpaperMask);
    ['wallpaperUrl', 'wallpaperName', 'wallpaperBingDate', 'wallpaperBingUrl', 'wallpaperBingTitle', 'wallpaperAnimeDate', 'wallpaperAnimeUrl'].forEach((key) => {
      if (typeof state.settings[key] !== 'string') state.settings[key] = DEFAULT_SETTINGS[key];
    });
    if (state.settings.wallpaperSource === 'url' && !normalizeWallpaperUrl(state.settings.wallpaperUrl)) {
      state.settings.wallpaperSource = 'none';
      state.settings.wallpaperUrl = '';
    }

    const storedLinks = await storageGet('links');
    if (Array.isArray(storedLinks)) {
      const seenIds = new Set();
      state.links = [];
      storedLinks.forEach((item) => {
        const link = sanitizeLink(item);
        if (!link) return;
        if (seenIds.has(link.id)) link.id = makeId();
        seenIds.add(link.id);
        state.links.push(link);
      });
    } else {
      state.links = DEFAULT_LINKS.map((link) => ({
        id: makeId(),
        title: link.title,
        url: link.url
      }));
      saveLinks();
    }

    applyTheme(state.settings.theme);
    updateThemeButtons();
    applyPaletteTheme(state.settings.palette);
    updatePaletteButtons();
    applyClockAlign(state.settings.clockAlign);
    measureDigitCells();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measureDigitCells();
        updateClock();
      }).catch(() => {});
    }
    applySeconds(state.settings.showSeconds);

    buildEngineMenu();
    applyEngine(state.settings.engine);

    renderLinks({ animate: true, page: 0 });
    applyOpenMode(state.settings.openInNewTab);
    bindEvents();
    initQuote();
    initWeather();
    initWallpaper();

    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      window.setTimeout(() => {
        const active = document.activeElement;
        if (!state.drawerOpen && !els.linkModal.open && !els.importModal.open &&
            (active === document.body || active === els.searchInput)) {
          els.searchInput.focus({ preventScroll: true });
        }
      }, 180);
    }
  }

  init();
})();
