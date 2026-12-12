# Sense-Yangcheng-Chain-Cheng

**澄链 · 阳澄湖大闸蟹溯源与礼盒查验**

[版本选择首页](https://js1321.github.io/Sense-Yangcheng_Chain-Cheng/) · [在线体验 V1](https://js1321.github.io/Sense-Yangcheng_Chain-Cheng/v1.html) · [在线体验 V2](https://js1321.github.io/Sense-Yangcheng_Chain-Cheng/v2.html)

Chain Cheng explores two approaches to tracing Yangcheng Lake crab gift boxes. V1 connects production quotas with purchase reviews. V2 lets customers, merchants and platform staff follow the same box through verification and incident reporting.

## Version guide / 版本对比

| 版本 | 网页演示 | 本地应用源码 |
| --- | --- | --- |
| [V1](v1.html) | 产量配额、发码核销、单码单评、图片哈希、文化盲盒 | [Node.js + Go + Hyperledger Fabric](chain-cheng-v1-source.zip) |
| [V2](v2.html) | 四态查验、商户批次、门店查询、异常反馈、操作记录 | [Python + Flask + SQLAlchemy](chain-cheng-v2-source.zip) |

## Try it / 体验流程

### V1 · 从配额到评价

1. 使用自动加载的示例码 `CC-DEMO-001`，查看批次和剩余配额。
2. 确认收货并核销，选择一张本地图片并保存评价。再选同一张图片核对 SHA-256 哈希，原图不会上传。
3. 展开管理员与蟹农操作面板，追加配额或生成新码，观察配额变化。

### V2 · 从查验到反馈

1. 点击「填入示例」并查验。首次匹配显示绿色，再次提交显示黄色。选择「测试错误码」和「模拟限流」分别查看红色和灰色结果。
2. 在商户工作台创建批次并发码。通过「模拟扫码」打开礼盒，暂停批次后再次查验。
3. 提交模拟反馈，切换到平台管理查看记录并处理反馈。

## Deployment / 运行方式

The [landing page](index.html), [V1 interface](v1.html) and [V2 interface](v2.html) run on GitHub Pages. Both online versions use simulated records stored in the current browser. The online demos have no shared backend, live credentials or blockchain connection. They cannot authenticate real products or certify geographic origin.

线上示例只保存在当前浏览器，不跨设备同步，可分别重置。请勿输入真实个人或商品信息。平台登记不等于官方产地认证。

如需运行后端，请下载上表对应源码包，解压后阅读各自的 README。开发密码、环境密钥、本地数据库、上传记录和工具缓存均已排除。

- **V1** 需要支持 Docker 的 Linux 或 WSL2 环境。若解压后脚本缺少执行权限，请在项目根目录运行 `chmod +x network/*.sh network/scripts/*.sh tests/*.sh`。
- **V2** 在独立的 Python 3.12 环境中运行。请配置新密钥和空数据库，使用包内迁移与示例数据命令。浏览器版本通过 [demo.js](demo.js) 演示角色切换及状态变化。

## Credits / 来源

V2 builds on [AmigoUK/BarcodeLabelGen](https://github.com/AmigoUK/BarcodeLabelGen). Its original [license text](LICENSE) and notices are retained in the V2 source package. The Pages edition adapts the original interfaces for a browser-only demonstration.
