# KRIS — 品牌、内容与商业服务

网站：https://kris-yuan.netlify.app/

当前版为视觉与交互改版：流动视频背景、大字号 KRIS、可拖动项目卡片、四方向服务切换、横向作品画廊与合作弹窗。首页可见文字较上一版减少约 66%，长内容保留在完整案例和履历详情中。

## 交互

- 首屏项目卡片：桌面拖动、键盘方向键移动，点击或 Enter 查看案例；手机点击查看。
- 四类服务：点击切换图片、短介绍、交付标签及关联案例；支持方向键、Home、End。
- 作品画廊：手机滑动、桌面拖动、左右按钮与键盘切换。
- AI 品牌视频：直接打开原有作品播放器。
- 合作方向：选择后进入咨询弹窗，生成邮件或复制需求。
- 动态背景：可以播放或暂停；离开首屏与切换后台时暂停。手机默认静态封面，可手动播放；尊重减少动态效果设置。

所有案例图为对应项目素材；原有 17 个案例、图片、导图、AI 视频、已保存文案及简历保持可访问。

## 备份与历史版本

- [原站完整备份](https://github.com/554332044kris-cyber/kris-portfolio-1.2/tree/backup/netlify-source-2026-12-01)：原站源码、线上首页快照、素材、简历、外部背景视频及校验清单。
- [上一版商业服务网站源码](https://github.com/554332044kris-cyber/kris-portfolio-1.2/tree/feature/personal-brand-services-2026-12-01)。
- `portfolio-v1.html` 保留最初作品集页面。

## 主要文件

- `index.html`：当前首页结构与短文案。
- `assets/visual.css`：当前视觉与响应式样式。
- `assets/visual.js`：当前交互、视频控制、合作弹窗。
- `assets/portfolio.css` / `assets/portfolio.js`：完整案例、素材和履历详情；其中 `SAVED_COPY` 是原站已保存的文字覆盖。
- `assets/media/brand-motion.mp4`：原站视频的本地副本，避免依赖外部 CDN。
- `assets/site.css` / `assets/site.js`：上一版资源，当前首页不加载。
- `source/`：原站 React/Vite 工程，作为历史源码保留。
- `review/visual-qa.json`：本次浏览器交互检查结果。

## 本地预览与发布

```bash
python3 -m http.server 8000
python3 scripts/package-site.py
```

打开 http://localhost:8000 。`site-dist/` 是部署目录，打包排除源码、备份、检查文件与本机配置。

```bash
python3 scripts/deploy-netlify.py               # 预览
python3 scripts/deploy-netlify.py --production  # 更新原网址
```

上传工具读取本机保存的 Netlify 登录，不包含凭据。当前 Netlify 使用文件部署，GitHub 分支没有自动发布绑定。`.netlify/` 已忽略。

## 咨询与验证

合作弹窗生成邮件，访客需要在自己的邮件应用确认发送；也可以复制需求和微信。没有服务器表单收件箱。

已检查 320、375、390、768、1024、1440 像素布局；卡片拖动与点击、四服务切换与键盘导航、画廊滑动、17 案例、AI 视频、合作弹窗、邮件生成、复制与减少动态效果模式。历史案例沿用原有个人职责与数据口径，本次未重新核验业绩。
