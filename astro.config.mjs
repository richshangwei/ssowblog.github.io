import { defineConfig } from 'astro/config';

// 此 repo 位於 richshangwei 帳號下，網址為 https://richshangwei.github.io/ssowblog.github.io/
// 若日後改名為「richshangwei.github.io」，請刪除 base 這一行。
export default defineConfig({
  site: 'https://richshangwei.github.io',
  base: '/ssowblog.github.io',
});
