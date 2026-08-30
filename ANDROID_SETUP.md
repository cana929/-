# 微精通 Android 壳准备说明

当前日期：2026-08-28

这个项目已经升级为 `Vite + Capacitor Android` 结构，但当前目录里还没有真正生成 `android/` 原生工程。这样做的目的，是先保持 GitHub Pages 版本和 Web 版都能正常维护，再在你本机有 Android Studio 环境时补出 APK。

## 你需要准备

1. Node.js
2. Android Studio
3. Android SDK
4. JDK 17 或兼容版本

## 初始化 Web 与 Android 工程

在项目根目录执行：

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

## 打包思路

1. 用浏览器先确认 PWA 版功能正常。
2. 执行 `npx cap add android` 生成原生工程。
3. 在 Android Studio 里打开 `android/`。
4. 用模拟器或真机调试。
5. 通过 `Build > Build Bundle(s) / APK(s) > Build APK(s)` 输出 APK。

## 说明

- 当前前端代码在 `src/`，静态资源在 `public/`，构建后输出到 `dist/`。
- `Capacitor` 现在会读取 `dist/` 作为 Web 资源目录。
- 如果你希望我下一步继续，我可以直接帮你补 Android 图标、启动页、签名打包说明，或者接入真实课程内容数据。
