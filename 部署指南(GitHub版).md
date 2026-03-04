# 青桔Furry 网站部署指南 (GitHub版)

既然 Gitee 操作较复杂，我们推荐使用全球最通用的 **GitHub Pages**。
它的网页版上传功能非常强大（支持直接拖拽文件夹），且**完全免费**，服务**永久稳定**。

---

## 步骤一：注册 GitHub
1.  访问 [GitHub 官网 (github.com)](https://github.com/)。
2.  点击右上角 "Sign up" 注册账号（需要邮箱）。

## 步骤二：创建仓库
1.  登录后，点击右上角 `+` 号 -> **"New repository"**。
2.  **Repository name** (仓库名)：填写 `qingju-furry`。
3.  **Public/Private**：必须选择 **"Public"** (公开)。
4.  点击底部的 **"Create repository"** 按钮。

## 步骤三：上传文件 (最关键的一步)
1.  在创建好的仓库页面，找到文字链接：**"uploading an existing file"**（通常在 Quick setup 框里）。
2.  **直接拖拽**：
    *   打开您电脑上的 `web` 文件夹。
    *   **全选**里面的所有内容（`index.html`, `images` 文件夹, `css` 文件夹等）。
    *   直接拖拽到 GitHub 的灰色上传区域中。
    *   *GitHub 的网页版支持拖拽文件夹，这是它比 Gitee 方便的地方。*
3.  等待文件传输进度条走完。
4.  在底部 "Commit changes" 区域，点击绿色的 **"Commit changes"** 按钮。

## 步骤四：开启网站
1.  文件上传后，点击仓库顶部的 **"Settings"** (设置) 图标。
2.  在左侧菜单栏找到 **"Pages"**。
3.  在 "Build and deployment" 下的 **Branch** 选项中：
    *   将 `None` 改为 `main` (或 `master`)。
    *   文件夹保持 `/ (root)`。
    *   点击 **"Save"**。
4.  等待 1-2 分钟，刷新页面，您会在顶部看到：
    > "Your site is live at..."
    
    这就是您的永久访问链接！

---

## 常见问题
*   **访问速度**：GitHub 在国内部分地区可能首次加载较慢，但它是全球最稳定的静态托管平台，不会跑路，非常适合长久保存您的作品。
