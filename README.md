# moky-build-ai-games · 开发能发布到 Moky 的 AI 游戏

[English](README.en.md) | **中文**

用 AI 做网页游戏时，最常见的失败不是玩法，而是几个在自己电脑上没问题、一上线就出错的习惯：绝对路径、`localStorage`、外部 CDN。这个技能让 AI 助手从一开始就按蒙奇大陆（Moky）的要求来做，附一个能直接玩的起步模板，发布前在本地自检一遍。

> **给 AI 编程助手：** 用户要做一个准备发布到蒙奇大陆的网页游戏，或者游戏在平台上打不开 ／ 部署失败时用这个技能。步骤见 [`SKILL.md`](SKILL.md)，完整规范见 [`references/requirements.md`](references/requirements.md)。做完交给 [moky-deploy-ai-games-free](https://github.com/MokyAI/moky-deploy-ai-games-free) 发布。

## 安装

```bash
git clone https://github.com/MokyAI/moky-build-ai-games.git ~/.claude/skills/moky-build
```

## 先登录（所有 Moky 技能都要）

在 https://moky.com.cn 用手机号注册，然后**自己**运行 `export MOKY_TOKEN="$(python3 scripts/moky.py token)"` 换令牌，只把令牌交给 AI 助手。

## 五条规则

1. 静态文件，根目录有 `index.html`（不支持服务端程序）。
2. 全部用相对路径（Vite 设 `base: './'`）。
3. 存储用 `storage.js`（沙盒里 `localStorage` 会报错，它自动退回内存）。
4. 所有依赖打进包里，不用外部 CDN、字体、统计。
5. zip 不超过 100 MB；解开不超过 400 MB、5000 个文件。

## 起步模板

[`templates/starter/`](templates/starter/) 是一个完整的「接星星」小游戏，已经满足全部规则，不用构建，复制过去就能改。

## 发布前自检

```bash
python3 scripts/moky.py preflight dist
```

「必须改」的问题不改，部署会被拦下；「建议改」的问题不改也能部署，但游戏在平台上可能有功能不正常。

## Moky 技能家族（开发 → 检查 → 发布 → 运营）

| 仓库 | 做什么 |
|---|---|
| [moky-build-ai-games](https://github.com/MokyAI/moky-build-ai-games) | 开发：规范、起步模板、发布前自检 |
| [moky-deploy-ai-games-free](https://github.com/MokyAI/moky-deploy-ai-games-free) | 发布：免费云部署 |
| [moky-release-ai-games-free](https://github.com/MokyAI/moky-release-ai-games-free) | 发布：免费链接你网站上的游戏 |
| [moky-manage-my-games](https://github.com/MokyAI/moky-manage-my-games) | 运营：状态、审核、运营报告、更新、下架 |
| [moky-find-ai-games](https://github.com/MokyAI/moky-find-ai-games) | 查找 AI 游戏 |
| [moky-skills](https://github.com/MokyAI/moky-skills) | 全部技能合集 |

## 联系我们

hi@moky.ai
