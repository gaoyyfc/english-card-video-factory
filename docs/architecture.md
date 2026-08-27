# 系统架构

```mermaid
flowchart LR
    A[主题/素材] --> B[Episode 内容包]
    B --> C[TTS 生成]
    C --> D[语音时间轴]
    B --> E[Remotion 模板]
    D --> E
    E --> F[预览与渲染]
    F --> G[MP4/封面/Caption]
    G --> H[抽帧与发布 QA]
```

`src/data` 是内容适配层，`src/components` 和各 Video 组件构成表现层，`scripts` 负责 episode 切换、配音、渲染和交付。模板不直接保存 API 密钥，所有外部凭据均从环境变量读取。
