# Web Toolbox

纯浏览器本地处理工具集 · 文件不上传服务器 · 零后端

## 特性

- **纯前端**：音视频、图片、PDF、文本全部在浏览器本地完成
- **车机友好**：专为车载 U 盘 / 蓝牙场景优化的预设与防削峰
- **可扩展**：`assets/tools-registry.json` + 统一布局，新增工具只需建页 + 登记
- **合规就绪**：内置 ads.txt、隐私政策、站点验证 meta

## 本地预览

```bash
npx serve .
# 或 python -m http.server 8080
```

## 部署

推荐 Cloudflare Pages：
1. 连接本仓库
2. Build command 留空
3. Output directory 填 `/`
4. 绑定自定义域名后更新 `robots.txt` 与 `sitemap.xml` 中的域名

## 外链扩展（隔离）

- [YM 优选 IP](https://cfip.itoo.de5.net/#cTop)
- [CF 优选订阅生成器](https://sub.itoo.de5.net/)
- [LibreTV](https://tv.itoo.de5.net/)

仅以独立外链形式存在，不嵌入主站。

## License

MIT（工具代码） · 请勿将本站用于侵犯版权用途
