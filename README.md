# English Card Video Factory

[![CI](https://github.com/gaoyyfc/english-card-video-factory/actions/workflows/ci.yml/badge.svg)](https://github.com/gaoyyfc/english-card-video-factory/actions/workflows/ci.yml)

面向英语知识类短视频的自动化生产工具。把内容配置转换为可预览、可复用、可批量导出的竖屏视频，覆盖脚本组织、TTS 旁白、字幕时间轴、动画模板、封面与发布文案。

![词根视频封面](docs/images/word-root-cover.png)

## 为什么做这个项目

传统短视频制作需要在文案、配音、字幕和剪辑工具之间反复切换。本项目将生产流程抽象为“内容包 + 单一 Remotion 模板”，新视频主要修改结构化内容，而不是复制和手工调整整个工程。

## 产品亮点

- 三类内容模板：词根词族、英语句型、情景跟读。
- 数据驱动画面：单词数量变化时自动计算卡片布局、连线和字号。
- 音画同步：根据真实 TTS 时间轴驱动气泡、字幕和高亮词卡。
- 标准化交付：统一生成 MP4、封面、caption、发布说明和 QA 记录。
- 可复用工作流：内置生成规范、视觉规则与发布检查清单。

![情景跟读抽帧](docs/images/read-aloud-contact-sheet.jpg)

## 技术栈

React · TypeScript · Remotion · Node.js · TTS API

## 仓库结构

```text
src/                 Remotion 组件、场景与时间轴逻辑
scripts/             episode 切换、配音、渲染及质量检查
skills/              内容生产与视觉规范
examples/            脱敏后的代表性内容配置
public/assets/        运行所需的轻量静态资源
docs/images/          项目展示图
```

## 本地运行

```bash
npm install
npm run preview
```

如需调用配音服务，请复制 `.env.example` 为 `.env.local` 并填写自己的密钥。仓库不包含任何真实密钥、批量音频、BGM 或生成视频。

## 我的工作

独立完成需求拆解、内容生产流程设计、Remotion 模板搭建、Prompt 约束、TTS 与字幕时间轴联动，以及多主题测试和视觉 QA。

## 项目材料

- [产品案例](docs/product-case-study.md) · [系统架构](docs/architecture.md) · [指标计划](docs/metrics.md) · [面试讲解](docs/interview-guide.md)

## 隐私与素材说明

本仓库是作品集版源码。为控制仓库体积并避免素材授权争议，未包含本地 BGM、批量生成音视频与完整生产数据。
