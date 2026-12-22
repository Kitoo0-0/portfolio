# Portfolio

将解压后的全部文件一起上传到 GitHub 仓库根目录，确保首页为 index.html。选择 Settings → Pages → Deploy from a branch → main → / (root) → Save。等待部署完成，在 Pages 中查看网址。项目可在子目录下运行，无需安装依赖。

## 个人资料
在 profile.js 中填写公开昵称和邮箱，空字符串会自动隐藏对应信息。例如

```js
const profile = { name: "Mia", school: "Example University", email: "hello@example.com" };
```

保存并提交到 main 即可更新。网站和公开仓库的内容任何人都可以查看。请勿上传 API 密钥。若希望匿名，请同时检查 GitHub 用户名、提交作者和仓库名。

## 内容
- index.html 包含首页文字，竖线分隔中英文。app.js 开头为项目资料和帖子。style.css 控制配色与布局。
- work.pdf 是原始作品集，公开发布前请确认素材与 PDF 可以公开分享。
- 分享单个案例时在站点地址后加 #Lyvrae、#Mofeea、#VarietyNana 或 #TeddyTales。英文版可加 ?lang=en#Lyvrae。

## V3
点击相机切换互动图标，点击相纸前往社媒板块。拖动气球小狗旋转，点击弹跳。模型基于本地 Three.js 生成，缺少 WebGL 2 时显示预渲染图。字体、模型代码、图片和依赖均随站点提供。无需构建。

## V4
独立站和海外社媒可分别通过 #work、#social 分享。社媒研究、栏目策略和创作样稿对应 #research、#strategy、#creative。中英文研究数据和店铺说明在 chapters.js 中。关于我下方可查看 20 页原稿。
V5 社媒封面为 #social，完整研究可直接分享 #study。
