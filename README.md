# 五子棋游戏 - GitHub Pages 部署指南

这是一个详细的部署指南，适合GitHub初学者。

## 📋 前置要求

- 已注册并登录GitHub账号
- 已安装Git（如果没有，请先下载安装：https://git-scm.com/downloads）

## 🚀 部署步骤

### 第一步：在GitHub上创建新仓库

1. 打开浏览器，访问 https://github.com
2. 确保你已经登录账号
3. 点击页面右上角的 **"+"** 号，选择 **"New repository"**（新建仓库）
4. 填写仓库信息：
   - **Repository name**（仓库名称）：输入 `wuziqi` 或你喜欢的名字
   - **Description**（描述）：可选，例如 "五子棋游戏"
   - **Public**（公开）：选择 Public（公开），这样GitHub Pages才能免费使用
   - **不要勾选** "Add a README file"、"Add .gitignore"、"Choose a license"（这些我们稍后手动添加）
5. 点击 **"Create repository"**（创建仓库）按钮

### 第二步：在本地初始化Git仓库

1. 打开命令行工具（Windows上可以使用PowerShell或Git Bash）
2. 进入你的项目目录：
   ```bash
   cd F:\gitCode\minigame\wuziqi
   ```
3. 初始化Git仓库：
   ```bash
   git init
   ```
4. 添加所有文件到Git：
   ```bash
   git add .
   ```
5. 提交文件：
   ```bash
   git commit -m "初始提交：五子棋游戏"
   ```

### 第三步：连接本地仓库到GitHub

1. 在GitHub仓库页面，你会看到一个快速设置页面
2. 找到 **"…or push an existing repository from the command line"** 部分
3. 复制并执行这两条命令（将 `你的用户名` 替换为你的GitHub用户名）：

   ```bash
   git branch -M main
   git remote add origin https://github.com/你的用户名/wuziqi.git
   git push -u origin main
   ```

4. 如果提示输入用户名和密码：
   - 用户名：输入你的GitHub用户名
   - 密码：**不是你的GitHub登录密码**，而是需要使用 **Personal Access Token**（个人访问令牌）
   - 如果还没有Token，请继续看下面的"获取Personal Access Token"部分

### 第四步：获取Personal Access Token（如果需要）

如果Git要求输入密码，你需要创建一个Personal Access Token：

1. 登录GitHub，点击右上角头像
2. 选择 **"Settings"**（设置）
3. 在左侧菜单中找到 **"Developer settings"**（开发者设置）
4. 点击 **"Personal access tokens"** → **"Tokens (classic)"**
5. 点击 **"Generate new token"** → **"Generate new token (classic)"**
6. 填写信息：
   - **Note**（备注）：输入 "Git操作" 或任意描述
   - **Expiration**（过期时间）：选择你想要的过期时间
   - **Select scopes**（选择权限）：勾选 **"repo"**（这会自动勾选所有repo相关权限）
7. 点击 **"Generate token"**（生成令牌）
8. **重要**：立即复制生成的Token（只显示一次，关闭页面后就看不到了）
9. 在命令行输入密码时，粘贴这个Token而不是你的GitHub密码

### 第五步：启用GitHub Pages

1. 在GitHub仓库页面，点击上方的 **"Settings"**（设置）标签
2. 在左侧菜单中找到 **"Pages"**（页面）选项
3. 在 **"Source"**（源）部分：
   - 选择 **"Deploy from a branch"**（从分支部署）
   - **Branch**（分支）：选择 **"main"**
   - **Folder**（文件夹）：选择 **"/ (root)"**（根目录）
4. 点击 **"Save"**（保存）按钮
5. 等待几秒钟，页面会刷新并显示你的网站地址，格式类似：
   ```
   https://你的用户名.github.io/wuziqi/
   ```

### 第六步：访问你的游戏

1. 等待1-2分钟让GitHub Pages完成部署
2. 访问显示的网站地址，或者手动访问：
   ```
   https://你的用户名.github.io/wuziqi/
   ```
3. 如果页面显示404，请等待几分钟后再试（首次部署可能需要更长时间）

## 🔄 更新游戏（修改代码后）

如果你修改了代码，需要重新部署：

1. 在项目目录下，执行以下命令：
   ```bash
   git add .
   git commit -m "更新游戏功能"
   git push
   ```
2. 等待1-2分钟，GitHub Pages会自动更新你的网站

## 📝 常见问题

### Q1: 推送代码时提示"fatal: could not read Username"
**A:** 需要配置Git的用户名和邮箱：
```bash
git config --global user.name "你的GitHub用户名"
git config --global user.email "你的GitHub邮箱"
```

### Q2: 推送代码时提示"remote: Support for password authentication was removed"
**A:** 需要使用Personal Access Token，参考上面的"第四步"。

### Q3: 网站显示404错误
**A:** 
- 确保仓库是Public（公开）的
- 确保在Settings → Pages中正确配置了Source
- 等待几分钟后再试（首次部署需要时间）

### Q4: 网站可以访问，但样式或功能不正常
**A:** 
- 检查浏览器控制台是否有错误（按F12打开开发者工具）
- 确保所有文件（index.html, style.css, game.js）都已上传到仓库
- 检查文件路径是否正确

### Q5: 如何修改仓库名称？
**A:** 
1. 进入仓库的Settings页面
2. 滚动到最下方，找到"Danger Zone"（危险区域）
3. 点击"Change repository name"（更改仓库名称）
4. 注意：修改后，GitHub Pages的URL也会改变

## 🎮 游戏说明

- **简单难度**：AI随机落子，适合新手练习
- **中等难度**：AI会防守和进攻，有一定挑战性
- **困难难度**：AI使用高级算法，非常具有挑战性

## 📞 需要帮助？

如果遇到问题，可以：
1. 检查GitHub的官方文档：https://docs.github.com/pages
2. 在GitHub仓库的Issues中提问
3. 搜索相关错误信息

---

祝你部署顺利，游戏愉快！🎉

