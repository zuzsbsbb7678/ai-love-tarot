# 上线指南（0 成本，30 分钟）

按顺序做完，你会拿到一个 `xxx.vercel.app` 公开链接，全世界都能访问。

---

## ① 申请 Gemini API Key（免费，3 分钟）

1. 去 https://aistudio.google.com/apikey
2. 用 Google 账号登录（没有就注册一个，免费）
3. 点 **Create API Key** → 选 **Create API key in new project**
4. 复制出现的 key（形如 `AIzaSy...`），先存到记事本里

**免费额度**：Gemini 2.5 Flash 每天 1500 次调用，每分钟 15 次。前 50 个用户每天来 30 次都够用。

---

## ② 注册 GitHub 账号（如果没有，5 分钟）

1. 去 https://github.com/signup
2. 邮箱、用户名、密码，过几个验证
3. 选免费方案 Free

---

## ③ 把代码推到 GitHub（5 分钟）

代码已经在 `~/ai-love-tarot`，git 已经提交。现在要建一个 GitHub 仓库并推上去。

**最简单的方法（用 gh CLI 已经装好了）**：

在终端跑：
```bash
cd ~/ai-love-tarot
gh auth login
```

会问你几个问题，按这样选：
- What account? → **GitHub.com**
- Preferred protocol? → **HTTPS**
- Authenticate Git with GitHub credentials? → **Yes**
- How would you like to authenticate? → **Login with a web browser**

然后它会给你一个一次性 code（8 位字符），打开浏览器粘进去授权。完成后回到终端跑：

```bash
cd ~/ai-love-tarot
gh repo create ai-love-tarot --public --source=. --remote=origin --push
```

执行完，你的代码就在 GitHub 上了。

---

## ④ 注册 Vercel + 部署（10 分钟）

1. 去 https://vercel.com/signup
2. 选 **Continue with GitHub**（用刚刚的 GitHub 账号一键登录）
3. 进入后点 **Add New... → Project**
4. 找到 `ai-love-tarot` 这个仓库，点 **Import**
5. 在 **Environment Variables** 那栏：
   - Name: `GEMINI_API_KEY`
   - Value: 粘贴第①步复制的 key
   - 点 **Add**
6. 点 **Deploy**

等 1-2 分钟，部署完成会显示你的 URL，类似：
```
https://ai-love-tarot-xxxxx.vercel.app
```

点开就是你的网站，全世界都能访问。

---

## ⑤（可选）换个好看的子域名

默认子域名带乱码后缀。想要干净的 `xxx.vercel.app`：

1. Vercel 项目页 → **Settings → Domains**
2. 输入想要的子域名，比如：
   - `velvettarot.vercel.app`
   - `whispertarot.vercel.app`
   - `lovewhispertarot.vercel.app`
3. 如果没人占用，点 **Add** 就生效了

**推荐的备选名（短、好记、英文用户能拼）**：
- velvettarot
- whispertarot
- moontarottoday
- lovewhisper-ai
- silktarot

---

## ⑥ 测一下

打开链接 → 输个问题（比如 "Will my ex come back?"）→ 点 Reveal → 看牌翻开 + AI 出 reading。

如果 reading 没出来 / 报错：
- 检查 Vercel 项目 → **Logs**，看有没有 `GEMINI_API_KEY missing`
- key 没填对就重新去 Settings → Environment Variables 改，改完要点 **Redeploy** 才生效

---

## 后续小事

- 想改文案、改颜色、改示例问题：编辑 `app/page.tsx`，`git commit && git push`，Vercel 会自动重新部署
- 想加付费墙、加更多牌阵（5 张 / 10 张 Celtic Cross）：下一版再说，先让免费版跑起来看有没有人用
