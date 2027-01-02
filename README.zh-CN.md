# anything-ics
[English](README.md) | 简体中文

<div align="center">
    <img src="./assets/header.png" />
    <p style="color: gray;">这盛世如你所愿.jpg</p>
</div>

本项目由其他小仓库合并而来，未来也将支持生成更多的 ics 文件，欢迎按照项目现有结构扩充自己的内容。\
产物将由 Actions 定期更新。\
什么是 [ICS](https://en.wikipedia.org/wiki/ICalendar)？\
所有日历都提供 ics 文件；不带 `-arc` 后缀的日历还提供 json 版数据，只需将订阅地址中的 `.ics` 换成 `.json`。数据定义见 `src` 内对应模块的 `type/ReleaseJsonType.ts`。

## 目前支持
- 原神生日 (gi-birthday)
- 原神活动 (gi-event)
- 原神活动·关键日 (gi-event-arc)
- 崩坏:星穹铁道活动 (sr-event)
- 崩坏星穹铁道活动·关键日 (sr-event-arc)
- 绝区零生日 (zzz-birthday)
- 绝区零活动 (zzz-event)
- 绝区零活动·关键日 (zzz-event-arc)
- 明日方舟生日 (ark-birthday)
- 明日方舟活动 (ark-event)
- 明日方舟活动·关键日 (ark-event-arc)
- 蔚蓝档案生日 (ba-birthday)
- 蔚蓝档案日服活动 (ba-event-jp)
- 蔚蓝档案日服活动·关键日 (ba-event-jp-arc)
- 蔚蓝档案国际服活动 (ba-event-gl)
- 蔚蓝档案国际服活动·关键日 (ba-event-gl-arc)
- 蔚蓝档案国服活动 (ba-event-cn)
- 蔚蓝档案国服活动·关键日 (ba-event-cn-arc)
- 鸣潮活动 (ww-event)
- 鸣潮活动·关键日 (ww-event-arc)
- 明日方舟:终末地生日 (end-birthday)
- 明日方舟:终末地活动 (end-event)
- 明日方舟:终末地活动·关键日 (end-event-arc)
- 星塔旅人生日 (ss-birthday-cn)
- 星塔旅人生日 (ss-birthday-en)
- 星塔旅人生日 (ss-birthday-jp)
- 星塔旅人活动 (ss-event-cn)
- 星塔旅人活动 (ss-event-en)
- 星塔旅人活动 (ss-event-jp)

带 `-arc` 后缀的日历是活动日历的精简版，只标记每场活动的开始日和结束日（单日全天事件），不标注整个活动持续期间。

<br/>

如果你想要的内容不在支持列表里，你可以：
- 提交一个 Issues 来告诉我
- 提交一个 PR (请先查阅下方的 "提交PR的大致步骤")

## 如何使用
1. 首先需要确定你的订阅地址，在上方目前支持中选择要订阅的内容并复制后面括号里的名字。
2. 将名字拼接到 `https://avgt.ink/ics/<name>.ics` 中，拼接好后就像这样：`https://avgt.ink/ics/gi-birthday.ics`。
3. 根据不同的软件填入不同的位置，详见 [本仓库Wiki](https://github.com/SmallZombie/anything-ics/wiki)。

⚠️ 如果你的网络环境无法访问 `github.io` 那么请使用 `proxy.avgt.ink`，完整链接像这样：`https://proxy.avgt.ink/ics/gi-birthday.ics`。\
⚠️ 如果链接无法使用，请使用 issues 提醒我。

## 提交 PR 的大致步骤
1. Fork 本仓库
2. 为你的模块起一个名字，并为其在 `src` 下建立一个目录
3. 参考已存在的模块编写你的数据获取和更新逻辑
    - 对于文件的保存路径，请使用 `BaseUtil.PathHelper`
    - 检查 `BaseUtil` 里的所有类和方法，或参考其他模块的写法
4. 在 `deno.json` 中为其添加任务，任务名需要与模块名相同
5. 测试你的任务
6. 在 `.github/workflows/daily-update.yml` 中为其编写自动化任务
7. 创建 Pull request

## 贡献者
感谢所有为本项目作出贡献的人！

<a href="https://github.com/SmallZombie/anything-ics/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=SmallZombie/anything-ics" alt="贡献者" />
</a>
