# Jiaxuan Li · 个人学术主页

[访问主页](https://hansonlegacy.github.io/) · [原始模板](https://github.com/luost26/academic-homepage)

## 更新内容

| 内容 | 编辑位置 |
| --- | --- |
| 姓名、单位、邮箱、简介、教育经历和学术链接 | `_data/profile.yml` |
| 头像、简历和论文配图 | `assets/`，上传文件后在对应配置中填入路径 |
| 论文 | 在 `_publications/` 添加 Markdown 文件 |
| 博文 | 在 `_posts/` 添加 `YYYY-MM-DD-标题.md`，使用 `blog_post` 布局 |
| 围棋照片、唱片和介绍 | `_data/interests.yml`，图片上传至 `assets/images/interests/` |
| 动态 | 在 `_news/` 添加 Markdown 文件 |
| 导航和首页栏目开关 | `_data/navigation.yml` 和 `_data/display.yml` |

没有条目时，首页会自动隐藏论文和动态栏目。

论文条目的基本格式如下。设为 `selected: true` 后，该条目也会出现在首页。

```yaml
---
title: "Paper title"
date: 2026-01-01
authors:
  - Jiaxuan Li
pub: "Conference or journal"
pub_date: "2026"
selected: true
links:
  Paper: https://example.com/paper
---
```

## 预览与发布

安装 Ruby 和 Bundler 后，在仓库根目录执行：

```sh
bundle install
bundle exec jekyll serve
```

访问 `http://localhost:4000/`。GitHub Pages 从 `main` 分支的仓库根目录构建 Jekyll。改动推送后，可在 [Actions](https://github.com/HansonLegacy/HansonLegacy.github.io/actions) 查看 `pages build and deployment` 的运行状态。
