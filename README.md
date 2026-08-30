# 微精通

一个适合 GitHub 托管、可安装到安卓桌面、支持离线使用的单机学习应用原型。

它现在同时支持两条路线：

- `GitHub Pages + PWA`：最快上线，安卓可安装，离线可用
- `Capacitor Android`：继续向 APK 安装包推进
- `Vite`：更标准的前端工程结构，方便后续继续开发

## 当前目录结构

```text
index.html
src/
  main.js
  styles.css
public/
  manifest.webmanifest
  sw.js
  icons/
package.json
capacitor.config.json
```

## 当前功能

- 领域设定：输入你的学习领域、目标和 30 天结果
- 知识地图：维护核心概念列表
- 每日循环：用 10 个任务形成可执行闭环
- 压缩卡：把概念压缩成一句话 + 关键词 + 场景 + 误区
- 30 天路线图：根据当前学习日自动显示阶段和今日焦点
- 最小项目：按步骤推进一个真实小项目
- 考官模式：随机生成 3 道口头解释题
- 错因复盘：按 4 类错误累计你的薄弱点
- 万能模板：一键复制当天可直接使用的学习提示词
- 历史轨迹：保留最近几次复盘记录
- 本地存储：所有数据保存在浏览器本地
- 导入导出：备份你的学习数据
- PWA：支持安卓安装与离线访问

## 本地打开

直接双击 `index.html` 可以预览界面，但要测试离线缓存和安装能力，建议通过静态服务器打开。

如果你的环境可以用 Node：

```bash
npm install
npm run dev
```

如果要构建发布版：

```bash
npm run build
```

## 发布到 GitHub Pages

1. 新建 GitHub 仓库。
2. 把当前目录文件推上去。
3. 仓库里已经自带 GitHub Actions 工作流：
   [deploy-pages.yml](C:/Users/Lenovo/Documents/Codex/2026-08-28/new-chat-5/.github/workflows/deploy-pages.yml)
4. 在仓库 `Settings -> Pages` 里把 `Source` 设为 `GitHub Actions`。
5. 推送到 `main` 分支后，GitHub 会自动执行 `npm install` 和 `npm run build`，然后发布 `dist/`。
6. 等待 Pages 发布完成后，用安卓 Chrome 打开站点。
7. 浏览器会出现“添加到主屏幕”或“安装应用”提示。

## 推荐的 GitHub Pages 方式

1. 仓库保存源码。
2. 通过 GitHub Actions 执行 `npm install` 和 `npm run build`。
3. 将 `dist/` 自动发布到 GitHub Pages。

## 网页版建议顺序

1. 先把示例领域改成你的真实主题。
2. 先用浏览器验证 5 个页面是否都正常。
3. 再用安卓手机打开 Pages 链接，测试安装和离线使用。
4. 等网页版内容稳定后，再考虑 APK 封装。

## Android 壳

项目已经加入：

- `package.json`
- `capacitor.config.json`
- `ANDROID_SETUP.md`

这表示安卓壳的配置已经准备好，但还没有在当前环境真正生成 `android/` 原生工程，因为这里缺少可执行的 npm / Android Studio 流程。

如果你在自己的电脑环境里继续执行，请看 [ANDROID_SETUP.md](C:/Users/Lenovo/Documents/Codex/2026-08-28/new-chat-5/ANDROID_SETUP.md)。

## 下一步建议

1. 把示例数据改成你的真实领域，比如短视频运营、直播脚本、英语口语、AI 变现。
2. 继续补“概念编辑/删除”“自定义压缩卡”“项目成果上传入口”。
3. 后续如果你想上架 APK，我们可以再把这一版迁移成 Capacitor Android 壳。
