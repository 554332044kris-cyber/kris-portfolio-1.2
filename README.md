# KRIS — 个人品牌与商业服务网站

网站：https://kris-yuan.netlify.app/

本版把个人作品集升级为品牌与商业服务网站：品牌与产品表达、海外内容运营、B 端内容获客、项目协同与交付。首页包含服务交付说明、六个精选案例、合作流程、个人介绍、FAQ 与项目咨询入口；完整保留 17 个原案例、原稿、导图、AI 视频及已保存的案例文字。

## 原版备份

- 完整改版前备份分支：[`backup/netlify-source-2026-12-01`](https://github.com/554332044kris-cyber/kris-portfolio-1.2/tree/backup/netlify-source-2026-12-01)
- 备份包含线上首页快照、源码、案例配图、AI 视频、简历及原站外部背景视频，校验清单见 `backups/netlify-2026-12-01/manifest.json`。
- `portfolio-v1.html` 保留原版作品集页面。原版页面仍使用外部背景视频与 Google Fonts；原视频文件另已备份在 GitHub 备份分支。
- 线上首页仅比仓库原首页多 Netlify 自动插入的托管注释；案例素材备份来自对应源码仓库。

## 文件与编辑

- `index.html`：新版首页、服务说明、个人介绍、联系方式与 SEO 信息。
- `assets/site.css`：新版响应式样式，采用系统字体。
- `assets/site.js`：移动导航、精选案例筛选、需求邮件与复制功能。
- `assets/portfolio.css` / `assets/portfolio.js`：保留的完整案例库、素材库和原有已保存文案。修改案例时请同时留意 `SAVED_COPY` 中原站保存的文字覆盖。
- `assets/cases/`、`assets/media/`、`assets/logos/`：原有公开素材。
- `docs/CV.pdf`：原有简历。
- `source/`：原站 React/Vite 工程，仅作历史源码保留，不是新版首页的构建入口。
- `review/qa-results.json`：浏览器检查记录。

## 本地预览与发布

```bash
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
python3 scripts/package-site.py
```

`site-dist/` 为可部署目录；打包仅包含网页、公开素材、简历和站点索引，不包含源码、备份、检查截图或本机配置。不要直接把整个仓库作为部署目录。

Netlify 当前采用文件部署，与 GitHub 主分支没有自动部署绑定。登录 Netlify CLI 后可运行：

```bash
netlify deploy --dir site-dist --site 6c3965f7-c068-404b-aadd-ad2ab9ca54a9
netlify deploy --prod --dir site-dist --site 6c3965f7-c068-404b-aadd-ad2ab9ca54a9
```

`scripts/deploy-netlify.py` 是本次使用的文件摘要上传工具，读取本机 Netlify 已保存登录，不包含凭据；默认创建预览，`--production` 更新线上网站。`.netlify/` 已在 `.gitignore` 中排除。

## 咨询功能

项目表单生成预填邮件，访客需要在自己的邮件应用确认并发送。复制需求、复制微信可作为替代入口。当前没有服务器表单收件箱，不会显示虚假的“提交成功”。网站不承诺固定报价、排期或项目业绩。

## 验证

已检查 320、375、390、768、1024、1440 像素布局；精选案例筛选、17 个原案例视图、AI 视频入口、服务方向选择、邮件生成、复制功能和手机导航。原有案例与素材数据引用的文件均存在。本次没有重新核验历史业绩，案例中的个人职责和数据口径沿用原有资料。
