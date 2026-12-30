/** The site's settings. Page text lives in src/content/. */
export const site = {
  /** After moving to another domain, also enter it under Settings → Pages in the GitHub repository. */
  url: 'https://zhangyifancharles.github.io',
  name: 'ZHANG Yifan Charles',
  /** Shown by search engines and in link previews. */
  description: 'ZHANG Yifan Charles — curious about machine behavior and LLM-based social simulation, political behavior, AI alignment, risk perception, and urban studies.',

  /** The menu at the top of every page, in order. */
  menu: [
    { label: 'About', path: '/' },
    { label: 'Notes', path: '/notes/' },
    { label: 'Projects', path: '/projects/' },
  ],

  /** The links at the bottom of every page, in order. */
  links: [
    { label: 'zhangcharlesyifan@gmail.com', url: 'mailto:zhangcharlesyifan@gmail.com' },
    { label: 'Instagram', url: 'https://www.instagram.com/charleszhang06/' },
  ],

  /** Where the writing page saves notes, and the anonymous address that signs them. */
  repository: 'zhangyifancharles/zhangyifancharles.github.io',
  commitEmail: '221933285+zhangyifancharles@users.noreply.github.com',
};
