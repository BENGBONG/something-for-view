/* Credybara Android App V1.0 · Interactive State Engine & 36-Screen Showcase */
(function () {
  "use strict";

  const SCREEN_NOTES = {
    "01": "冷启动品牌手绘开屏页（≤1.4s 自动进入首页，点击屏幕也可立即跳过）；后台并发预检本地草稿、登录态与生物识别硬件状态。",
    "02": "首页状态 A（新客探索态）：动态呼吸 Bara + 手绘纸感对话气泡 + 4 大借款用途插画卡 + 纯文字 AI 输入入口 + Google Play 合规披露。点击任一用途卡、输入框、底部 Account 或 Disclosures 体验跳转。",
    "03": "首页状态 B（草稿续填态）：流程中途点右上角 ✕ 返回时自动切换至此状态，主卡呈现停留步骤与进度条。点击 Continue 恢复至原步骤，或点 Start a new loan check 重置。",
    "04": "首页状态 C（7天报价生效态）：完成投递获批后展示有效倒计时与获批机构。点击「Ask Bara to compare these 2 options」进入 06 真实报价 AI 对比页，或点 Continue 打开机构签约页。",
    "05": "首页状态 D（报价已过期态）：历史报价超过有效期后彻底禁用旧外部链接，保留非敏感基础资料，点击 Check current options 一键直达 Step 5 重新确认软查询。",
    "06": "首页状态 C 联动页：点击状态 C 的 Ask Bara 进入。顶部固定两家有效获批机构卡（随时可点 Finish 打开 Chrome Custom Tabs），下方自动生成总利息与条款对比拆解。",
    "07": "Bara 纯文字引导键盘态（一期仅做纯文字，无语音入口）：可直接点击上方 3 条宽松示例句、点击软键盘/真实键盘输入文字；若输入含 9 位 SSN 数字将实时触发 35 本地脱敏拦截！",
    "08": "AI 五项理解确认卡：展示用途、金额、月供预算、期望期限、自评信用 5 项结构化解析结果。点击任一行 Edit 弹出 09 底部单行编辑坞；点击 Looks right 自动跳过已答步骤。",
    "09": "确认卡移动端底部联动编辑态：摒弃 PC 式行内 Cancel/Save 按钮，从屏幕底部停靠预设胶囊 + 数字输入条 + 单一 Done 确认键。点选月供胶囊或 Done 返回确认卡。",
    "10": "Step 1 选金额：承接所选借款用途，点击 $1,000 / $3,000 / $5,000 / $10,000 快捷胶囊实时更新借款金额与主按钮文案（选中态采用 #E6F4EC 浅薄荷绿描边）。",
    "11": "Step 2 还款偏好：4 枚定制手绘插画图标 + 右侧标准圆形单选框 Radio（⦿ / ◯，严禁误用多选打勾符号）。点选任一偏好自动推进至 Step 3。",
    "12": "Step 3 自评信用：明确提示自评不查征信，5 档标准圆形单选框 Radio（Not sure 同样有效可继续）。点选任一信用档位进入 Step 4 比价。",
    "13": "Step 4a 主流程示例比价与机构多选：右上角采用圆角方框多选 Checkbox（☑），支持点选切换机构数量；点击底部快捷问题发起 100% 主流程内追问（禁半屏遮罩弹窗）。",
    "14": "Step 4b 主流程追问等待态：发送问题后立即在主流程下方展示 Bara 三点脉冲思考气泡（• • •），约 1.2 秒自动流转至 15 多轮回答完成态（点 ■ 可中止）。",
    "15": "Step 4c 多轮追问完成态与吸顶机构条：对话向下滚动把机构卡挤出视口后，顶栏下方自动吸顶已选机构摘要条，点 Show cards 回到卡片，点 Continue 直接进 Step 5。",
    "16": "Step 5 个人资料折叠摘要与 SSN 软查询授权：已完成的三段公共资料折叠为清爽双行摘要卡；点 Read FCRA & E-Sign 拉起 17 原生半屏抽屉且不丢失勾选态；点主按钮发起预审轮询。",
    "17": "原生半屏协议条款抽屉（Material 3 Bottom Sheet）：支持切换 E-Sign / Privacy / FCRA 标签页阅读完整条款，点击底部按钮或半透明背景无损返回原页面。",
    "18": "Step 6a 预审匹配结果与机构多选：区分报价型（Cedar 展示真实月供/APR）与线索直连型（LoneStar 德州直连提前标明还需补充的 4 类资料标签），不符准入机构置灰。",
    "19": "Step 6b 德州直连四组完整补充资料：涵盖 Photo ID、银行账户与开户时长（含 42 条拒收 ABA 路由号校验）、工资直存与薄荷绿推荐发薪日胶囊、当前工作时长四组必填项。",
    "20": "Step 6c 逐家投递结果与按钮内 5s 实时自动跳转：主按钮内嵌 5s 真实递减倒计时（可随时点 Cancel 取消），倒计时归零或手动点击立即拉起 21 Chrome Custom Tabs。",
    "21": "机构承接 · Android Chrome Custom Tabs 应用内安全浏览器：清晰展示 🔒 https:// 真实机构域名与 TILA 合同摘要，点击左上角 ✕ 一键返回 Credybara 原结果列表继续查看其他机构。",
    "22": "异常兜底 A（无直连匹配但已配置第三方合作贷超 PartnerOptions）：展示外部合作贷超卡片（含 8s 可取消自动打开倒计时，服务端排除源渠道 aff_id 防循环跳转）。",
    "23": "异常兜底 B（全部机构拒绝且未配置兜底贷超自救态）：自动隐藏 7 天账户保存提示，提供「调低借款金额 / 核对税前收入 / NFCC 非营利咨询」自救指引，保留已填资料一键重查。",
    "24": "Account Tab（未登录访客态）：手绘 7 天加密档案夹插画传达“保存获批链接、主动剔除 SSN 与银行卡号”价值，下方为宽行距合规披露与 CCPA 隐私菜单。",
    "25": "Account Tab（已登录态）：展示已验证邮箱、Fingerprint & Face Unlock 生物识别开关、7 天报价到期前 24h Push 提醒开关及邮件偏好设置。",
    "26": "账户注册 · 状态 A（发送验证码前填表态）：填写用户名、邮箱、12 位以上密码并勾选注册条款，点击 Send verification code 进入 6 位验证码状态 B。",
    "27": "账户注册 · 状态 B（42s 纯文本倒计时与 6 位验证码输入态）：支持点击数字键盘输入验证码，右上角为无边框静音倒计时文字（倒计时结束或点 Next 进入状态 C）。",
    "28": "账户注册 · 状态 C（倒计时结束无边框纯文字 Resend 重发态）：重发按钮采用克制的无边框纯文字链 Resend code，不抢夺主按钮焦点；点击 Verify 进入 29 生物识别开启引导。",
    "29": "首次注册/登录后引导开启指纹与面容解锁（App 内 Opt-in）：基于 Android USE_BIOMETRIC 普通权限（零相机运行时权限弹窗），点击开启绑定系统 Keystore。",
    "30": "老客回访登录 · Android 原生 BiometricPrompt 指纹与面容双模态弹窗：点击指纹或面容图标模拟系统级硬件核验通过并解锁 7 天有效报价，或点 Use password 回退密码登录。",
    "31": "找回密码确认态：手绘重置邮件插画 + 防枚举统一安全文案 + 无边框纯文字重发链，点击 Back to log in 返回登录。",
    "32": "状态与缺省 · Step 6 预审轮询等待态：手绘水豚沙漏等待插画，实时显示各机构响应进度，防重复提交提示，点击 Check request status 查看匹配结果。",
    "33": "状态与缺省 · 机构连接超时与弱网安抚态：明确提示“This is not a credit decision（非拒贷决定）”并展示本机草稿安全徽章，仅做幂等原单重试。",
    "34": "状态与缺省 · 预审阶段无任何机构匹配且无兜底贷超：展示手绘空状态插画与调低借款金额建议卡，点击保留原资料修改金额重查。",
    "35": "安全护栏 · AI 输入框敏感信息实时脱敏拦截态：本地正则检测到 9 位 SSN 或银行卡号数字串立即阻断外发并脱敏掩码，同时保留信用分数换算结果继续流程。",
    "36": "表单字段与 6 位验证码统一校验报错规范：采用温和清晰的暖赤陶红 #B4432C 原地提示具体修正方式（SSN 号段、9 位 ABA 路由号、6 位过期验证码），绝不清空其他合法输入。"
  };

  const DIRECTORY_GROUPS = [
    { title: "一、启动与首页四态 (01–06)", ids: ["01", "02", "03", "04", "05", "06"] },
    { title: "二、Bara 纯文字 AI 与对话流 (07–15)", ids: ["07", "08", "09", "10", "11", "12", "13", "14", "15"] },
    { title: "三、资料分层、德州直连与承接 (16–23)", ids: ["16", "17", "18", "19", "20", "21", "22", "23"] },
    { title: "四、账户、三态注册与指纹面容 (24–31)", ids: ["24", "25", "26", "27", "28", "29", "30", "31"] },
    { title: "五、轮询、弱网、脱敏与报错 (32–36)", ids: ["32", "33", "34", "35", "36"] }
  ];

  const SCENARIOS = [
    { id: "main", start: "01", title: "🚀 新客开屏与卡片进件主链路", desc: "01 开屏 → 02 首页选目标 → 10..13 比价 → 16 软查询 → 18..21 签约" },
    { id: "ai_text", start: "07", title: "✨ Bara 纯文字 AI 识别与底部编辑", desc: "07 纯文字输入 → 08 五项确认卡 → 09 移动端底部单行编辑" },
    { id: "ai_qa", start: "13", title: "💬 主流程多轮追问与顶部吸顶条", desc: "13 比价提问 → 14 三点脉冲思考气泡 → 15 自动吸顶已选机构条" },
    { id: "home_4", start: "04", title: "🏠 首页状态 C 联动已获批报价对比", desc: "04 7天生效态点击 Ask Bara → 06 真实报价 AI 对比 → 21 机构签约" },
    { id: "auth_bio", start: "24", title: "🔐 三态验证码注册与指纹/面容解锁", desc: "24 访客档案夹 → 26..28 纯文字重发注册 → 29 开启引导 → 30 双模态登录" },
    { id: "fallback_no_partner", start: "23", title: "🛡 全拒且未配兜底贷超自救态", desc: "23 投递全拒无贷超（隐藏保存卡+调额自救） / 22 第三方贷超 / 33 弱网安抚" },
    { id: "guardrail", start: "35", title: "⚠️ SSN 实时脱敏拦截与赤陶红报错", desc: "35 AI 输入框 9 位 SSN 本地阻断脱敏 / 36 字段与验证码报错规范" }
  ];

  // Live Runtime State
  const state = {
    viewMode: "phone",        // "phone" | "canvas"
    currentScreen: "01",
    overlayScreen: null,      // e.g. "17"
    history: [],
    homeState: "02",          // "02" | "03" | "04" | "05"
    draftResumeScreen: "16",
    isSignedIn: false,
    biometricsEnabled: true,
    loanGoal: "Pay off cards",
    loanAmount: 3000,
    monthlyBudget: "Up to $150 / mo",
    creditLabel: "Ask me next",
    typedPrompt: "I need $3,000 to pay off cards, can pay around $150 a month",
    selectedCompareCount: 2,
    selectedMatchedCount: 2,
    precheckTarget: "18",     // "18" | "22" | "33" | "34"
    otpDigits: ["4", "8", "2", "9", "", ""],
    timers: []
  };

  const phoneScreens = {};    // "01".."36" -> cloned DOM element in phone host
  const screenTitles = {};    // "01".."36" -> full Chinese artboard title
  let toastTimer = null;

  function clearAllTimers() {
    while (state.timers.length) {
      clearTimeout(state.timers.pop());
    }
  }

  function addTimer(fn, ms) {
    const id = setTimeout(fn, ms);
    state.timers.push(id);
    return id;
  }

  function addInterval(fn, ms) {
    const id = setInterval(fn, ms);
    state.timers.push(id);
    return id;
  }

  function showToast(msg, durationMs) {
    const el = document.getElementById("cbPhoneToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("visible"), durationMs || 2300);
  }

  function formatUSD(n) {
    return "$" + Number(n).toLocaleString("en-US");
  }

  function qpid(root, pid) {
    return root ? root.querySelector('[data-pencil-id="' + pid + '"]') : null;
  }

  function markHotspot(el, title, handler) {
    if (!el) return;
    el.setAttribute("data-cb-hotspot", "1");
    if (title) el.setAttribute("title", title);
    el.addEventListener("click", function (e) {
      e.stopPropagation();
      handler(e, el);
    });
  }

  // Navigate to a screen ("01".."36")
  function go(targetNum, opts) {
    const options = opts || {};
    if (!phoneScreens[targetNum]) return;

    if (options.asOverlay) {
      state.overlayScreen = targetNum;
      Object.keys(phoneScreens).forEach((k) => {
        phoneScreens[k].classList.toggle("is-overlay-screen", k === targetNum);
      });
      updateInspectorUI();
      return;
    }

    clearAllTimers();
    state.overlayScreen = null;

    if (!options.noHistory && state.currentScreen && state.currentScreen !== targetNum) {
      state.history.push(state.currentScreen);
      if (state.history.length > 30) state.history.shift();
    }

    state.currentScreen = targetNum;
    if (["02", "03", "04", "05"].includes(targetNum)) {
      state.homeState = targetNum;
    }
    if (["07", "08", "10", "11", "12", "13", "15", "16", "18", "19"].includes(targetNum)) {
      state.draftResumeScreen = targetNum;
    }

    Object.keys(phoneScreens).forEach((k) => {
      phoneScreens[k].classList.toggle("is-active-screen", k === targetNum);
      phoneScreens[k].classList.remove("is-overlay-screen");
    });

    syncDynamicValuesToScreen(targetNum);
    runScreenEnterEffects(targetNum);
    updateInspectorUI();
    syncUrlHash();
  }

  function closeOverlay() {
    if (!state.overlayScreen) {
      go(state.history.pop() || "16", { noHistory: true });
      return;
    }
    const ov = phoneScreens[state.overlayScreen];
    if (ov) ov.classList.remove("is-overlay-screen");
    state.overlayScreen = null;
    updateInspectorUI();
  }

  function goBack() {
    if (state.overlayScreen) {
      closeOverlay();
      return;
    }
    const prev = state.history.pop();
    if (prev && phoneScreens[prev]) {
      go(prev, { noHistory: true });
    } else {
      go(state.homeState || "02", { noHistory: true });
    }
  }

  function saveDraftAndExitFlow() {
    state.homeState = "03";
    go("03");
    showToast("草稿已自动保存在本机（首页已切换至状态 B · 草稿续填态）");
  }

  // Dynamic data sync across screens
  function syncDynamicValuesToScreen(num) {
    const sc = phoneScreens[num];
    if (!sc) return;
    const amtStr = formatUSD(state.loanAmount);

    if (num === "03") {
      const topRow = qpid(sc, "N7QxB1");
      const cta = qpid(sc, "S8sSlY");
      if (cta) (findFirstLeaf(cta) || cta).textContent = "Continue " + amtStr + " request";
      if (topRow) {
        const firstDiv = topRow.querySelector("div");
        if (firstDiv && firstDiv.children.length >= 1) {
          const titleLeaf = firstDiv.querySelector("div");
          if (titleLeaf && titleLeaf.textContent.includes("$")) {
            titleLeaf.textContent = amtStr + " · " + state.loanGoal;
          }
        }
      }
    }

    if (num === "08") {
      const userBub = qpid(sc, "cWVRV");
      if (userBub && state.typedPrompt.trim()) userBub.textContent = state.typedPrompt.trim();
      setConfirmRowValue(qpid(sc, "AD1fQ"), state.loanGoal);
      setConfirmRowValue(qpid(sc, "er7Z1"), amtStr);
      setConfirmRowValue(qpid(sc, "drbme"), state.monthlyBudget);
      setConfirmRowValue(qpid(sc, "kWmZt"), state.creditLabel);
    }

    if (num === "10") {
      const userBub = qpid(sc, "C31jzX");
      if (userBub) userBub.textContent = state.loanGoal;
      const baraBub = qpid(sc, "RFw2m");
      if (baraBub) baraBub.textContent = "Got it — " + state.loanGoal.toLowerCase() + ". How much would you like to borrow?";
      const bigAmt = qpid(sc, "Rpfhr");
      if (bigAmt) (findFirstLeaf(bigAmt) || bigAmt).textContent = amtStr;
      const cta = qpid(sc, "BLTLJ");
      if (cta) (findFirstLeaf(cta) || cta).textContent = "Continue with " + amtStr;
    }

    if (num === "11") {
      const val = qpid(sc, "U4TSlG");
      if (val) val.textContent = state.loanGoal + " · " + amtStr;
    }

    if (num === "12") {
      const val = qpid(sc, "qonMT");
      if (val) val.textContent = state.loanGoal + " · " + amtStr + " · Lowest total";
    }

    if (num === "13") {
      const txt = qpid(sc, "XqUVD");
      if (txt) txt.textContent = "Check real options with " + state.selectedCompareCount;
    }

    if (num === "18") {
      const txt = qpid(sc, "rkJUN");
      if (txt) {
        txt.textContent = "Continue with " + state.selectedMatchedCount + (state.selectedMatchedCount === 1 ? " provider" : " providers");
      }
    }
  }

  function setConfirmRowValue(rowEl, newVal) {
    if (!rowEl) return;
    const leaves = Array.from(rowEl.querySelectorAll("div")).filter((d) => d.children.length === 0 && d.textContent.trim());
    if (leaves.length >= 2) {
      leaves[1].textContent = newVal;
    }
  }

  // Screen Enter Lifecycle Effects (Splash auto-advance, 3-dot AI wait, Precheck poll, 5s/8s/42s timers)
  function runScreenEnterEffects(num) {
    if (num === "01") {
      addTimer(() => {
        if (state.currentScreen === "01" && state.viewMode === "phone") {
          go(state.homeState || "02", { noHistory: true });
        }
      }, 1350);
    }

    if (num === "14") {
      addTimer(() => {
        if (state.currentScreen === "14") {
          go("15", { noHistory: true });
        }
      }, 1250);
    }

    if (num === "32") {
      addTimer(() => {
        if (state.currentScreen === "32") {
          go(state.precheckTarget || "18", { noHistory: true });
          state.precheckTarget = "18";
        }
      }, 1400);
    }

    if (num === "20") {
      const sc = phoneScreens["20"];
      const barBlock = qpid(sc, "nQoL6");
      const btn = qpid(sc, "jsKk7");
      let sec = 5;
      let cancelled = false;

      const updateUi = () => {
        if (btn) {
          const t = findFirstLeaf(btn) || btn;
          t.textContent = cancelled ? "Continue to Cedar ↗" : "Continue (" + sec + "s)";
        }
        if (barBlock) {
          const leaves = getTextLeaves(barBlock);
          if (leaves[0]) {
            leaves[0].textContent = cancelled
              ? "Auto-open cancelled · Tap Continue anytime"
              : "Auto-opening secure review in " + sec + "s…";
          }
          if (leaves[1]) {
            leaves[1].style.display = cancelled ? "none" : "";
          }
        }
      };
      updateUi();

      sc._cancelAutoOpen = () => {
        cancelled = true;
        clearAllTimers();
        updateUi();
        showToast("已取消自动跳转，你可以按自己的节奏对比或点击任意机构继续");
      };

      addInterval(() => {
        if (cancelled || state.currentScreen !== "20" || state.viewMode !== "phone") return;
        sec -= 1;
        if (sec <= 0) {
          clearAllTimers();
          state.homeState = "04";
          go("21");
          showToast("已在 Android Chrome Custom Tabs 内打开机构安全签约页（点左上角 ✕ 返回原列表）");
        } else {
          updateUi();
        }
      }, 1000);
    }

    if (num === "22") {
      const sc = phoneScreens["22"];
      const btn = qpid(sc, "t3WxaK");
      const bar = qpid(sc, "IWiRt");
      let sec = 8;
      let cancelled = false;
      const updatePartnerUi = () => {
        if (btn) {
          const t = findFirstLeaf(btn) || btn;
          t.textContent = cancelled ? "Check Round Sky ↗" : "Check Round Sky (" + sec + "s)";
        }
        if (bar) {
          const leaves = getTextLeaves(bar);
          if (leaves[0]) leaves[0].textContent = cancelled ? "Auto-open cancelled" : "Opening Round Sky in Chrome Custom Tab… (" + sec + "s)";
          if (leaves[1]) leaves[1].style.display = cancelled ? "none" : "";
        }
      };
      updatePartnerUi();
      sc._cancelPartnerAuto = () => {
        cancelled = true;
        clearAllTimers();
        updatePartnerUi();
        showToast("已取消第三方合作贷超自动打开");
      };
      addInterval(() => {
        if (cancelled || state.currentScreen !== "22" || state.viewMode !== "phone") return;
        sec -= 1;
        if (sec <= 0) {
          clearAllTimers();
          go("21");
          showToast("已通过 302 短链在 Chrome Custom Tabs 打开合作方页面");
        } else {
          updatePartnerUi();
        }
      }, 1000);
    }

    if (num === "27") {
      const sc = phoneScreens["27"];
      const otpCard = qpid(sc, "hFuky");
      let sec = 42;
      const leaves = getTextLeaves(otpCard);
      const timerLeaf = leaves.find((el) => el.textContent.includes("Resend in"));
      addInterval(() => {
        if (state.currentScreen !== "27" || state.viewMode !== "phone") return;
        sec -= 1;
        if (sec <= 0) {
          clearAllTimers();
          go("28", { noHistory: true });
        } else if (timerLeaf) {
          timerLeaf.textContent = "Resend in " + sec + "s";
        }
      }, 1000);
    }
  }

  function getTextLeaves(root) {
    if (!root) return [];
    return Array.from(root.querySelectorAll("div")).filter((d) => d.children.length === 0 && d.textContent.trim().length > 0);
  }

  function findFirstLeaf(root) {
    const leaves = getTextLeaves(root);
    return leaves[0] || null;
  }

  // Sensitive SSN / Account Number Local Regex Check (matches PRD Section 3.2.1 & Screen 35)
  function hasSensitiveNumbers(text) {
    if (!text) return false;
    if (/\b\d{3}[-\s]?\d{2}[-\s]?\d{4}\b/.test(text)) return true; // 9-digit SSN
    if (/\b\d{9,19}\b/.test(text.replace(/[\s-]/g, ""))) {
      const digitsOnly = text.replace(/\D/g, "");
      if (digitsOnly.length >= 9) return true;
    }
    return false;
  }

  function parseNaturalLanguageToState(text) {
    const t = text || "";
    const amtMatch = t.match(/\$\s*([0-9]{1,2}(?:,[0-9]{3})*|[0-9]+)\s*(k)?/i);
    if (amtMatch) {
      let val = Number(amtMatch[1].replace(/,/g, ""));
      if (amtMatch[2]) val *= 1000;
      if (val >= 300 && val <= 35000) state.loanAmount = val;
    }
    const moMatch = t.match(/\$?\s*([0-9]{2,4})\s*(?:\/\s*mo|a\s+month|per\s+month|monthly)/i);
    if (moMatch) {
      state.monthlyBudget = "Up to $" + moMatch[1] + " / mo";
    }
    if (/emergency|medical|urgent/i.test(t)) state.loanGoal = "Emergency cash";
    else if (/home|car|auto|repair|fix/i.test(t)) state.loanGoal = "Home & auto fix";
    else if (/bill|rent|utilit/i.test(t)) state.loanGoal = "Everyday bills";
    else if (/card|debt|consolidat/i.test(t)) state.loanGoal = "Pay off cards";

    if (/excellent|7[2-9]\d|8\d\d/i.test(t)) state.creditLabel = "Excellent (720+)";
    else if (/good|6[6-9]\d|7[01]\d/i.test(t)) state.creditLabel = "Good (660–719)";
    else if (/fair|5[89]\d|6[0-5]\d/i.test(t)) state.creditLabel = "Fair (580–659)";
    else if (/needs work|poor|bad/i.test(t)) state.creditLabel = "Needs work (<580)";
  }

  // Bind all interactive hotspots across all 36 cloned phone screens
  function wireAllPhoneHotspots() {
    // Universal Flow Header Back & Close (✕) buttons across flow screens
    Object.keys(phoneScreens).forEach((num) => {
      const sc = phoneScreens[num];

      // Universal Back buttons
      sc.querySelectorAll('[data-pencil-name*="Left Back"], [data-pencil-name="Back + Bara"], [data-pencil-name="Back + Brand"], [data-pencil-name="Back"]').forEach((el) => {
        markHotspot(el, "返回上一页", () => goBack());
      });

      // Universal Right Stage Pill + Close (✕ icon is the last child svg/div)
      sc.querySelectorAll('[data-pencil-name="Right Stage Pill + Close"], [data-pencil-name="Close"]').forEach((el) => {
        const closeTarget = el.dataset.pencilName === "Close" ? el : (el.lastElementChild || el);
        markHotspot(closeTarget, "保存草稿并退出流程", () => {
          if (["26", "27", "28", "31"].includes(num)) {
            go(state.isSignedIn ? "25" : "24");
          } else {
            saveDraftAndExitFlow();
          }
        });
      });

      // Universal Bottom M3 2-Tab Navigation (Home / Account)
      sc.querySelectorAll('[data-pencil-name="Tab Home"]').forEach((el) => {
        markHotspot(el, "切换至 Home 首页", () => go(state.homeState || "02"));
      });
      sc.querySelectorAll('[data-pencil-name="Tab Account"]').forEach((el) => {
        markHotspot(el, "切换至 Account 账户中心", () => go(state.isSignedIn ? "25" : "24"));
      });

      // Universal Google Play Disclosures footer -> open 17 modal overlay
      sc.querySelectorAll('[data-pencil-name*="Disclosures"], [data-pencil-name="Google Play Compliance Footer"]').forEach((el) => {
        if (num !== "24" && num !== "25") {
          markHotspot(el, "查看利率、APR 与代表性示例合规披露抽屉", () => go("17", { asOverlay: true }));
        }
      });
    });

    // 01: Splash -> click anywhere to skip immediately to Home
    markHotspot(phoneScreens["01"], "点击跳过开屏进入首页", () => go(state.homeState || "02", { noHistory: true }));

    // 02: Home State A
    {
      const sc = phoneScreens["02"];
      const row1 = qpid(sc, "XadBT");
      const row2 = qpid(sc, "yPsI7");
      const goals = [
        { el: row1 && row1.children[0], goal: "Pay off cards", amt: 3000 },
        { el: row1 && row1.children[1], goal: "Emergency cash", amt: 2000 },
        { el: row2 && row2.children[0], goal: "Home & auto fix", amt: 5000 },
        { el: row2 && row2.children[1], goal: "Everyday bills", amt: 1200 }
      ];
      goals.forEach((g) => {
        markHotspot(g.el, "选择借款用途：" + g.goal, () => {
          state.loanGoal = g.goal;
          state.loanAmount = g.amt;
          go("10");
        });
      });
      markHotspot(qpid(sc, "PVYPY"), "点击唤醒 Bara 纯文字引导键盘", () => go("07"));
    }

    // 03: Home State B (Saved Draft)
    {
      const sc = phoneScreens["03"];
      markHotspot(qpid(sc, "S8sSlY"), "从上次停留步骤继续填写", () => go(state.draftResumeScreen || "16"));
      markHotspot(qpid(sc, "vnpPb"), "恢复草稿进度", () => go(state.draftResumeScreen || "16"));
      markHotspot(qpid(sc, "VwovT"), "清空当前草稿并重新开始", () => {
        state.homeState = "02";
        state.loanAmount = 3000;
        state.loanGoal = "Pay off cards";
        go("02");
        showToast("已清空旧草稿，回到首页新客探索态");
      });
    }

    // 04: Home State C (Active 7-Day Offers)
    {
      const sc = phoneScreens["04"];
      markHotspot(qpid(sc, "jryhb"), "打开 Chrome Custom Tabs 签约页", () => go("21"));
      markHotspot(qpid(sc, "D6LQ4"), "查看 Cedar & Pine 签约页", () => go("21"));
      markHotspot(qpid(sc, "P1OJv"), "查看 LoneStar Direct (TX) 签约页", () => go("21"));
      markHotspot(qpid(sc, "K6Lb4"), "进入 Bara 已获批报价 AI 对比解释页 (06)", () => go("06"));
      markHotspot(qpid(sc, "g9Lyj"), "发起新一轮借款比价", () => {
        state.homeState = "02";
        go("02");
      });
    }

    // 05: Home State D (Expired Quotes)
    {
      const sc = phoneScreens["05"];
      markHotspot(qpid(sc, "L3TQO"), "复用已存非敏感资料直达 Step 5 重新核价", () => go("16"));
      markHotspot(qpid(sc, "pTJ9H"), "修改借款金额或用途", () => go("10"));
    }

    // 06: Saved Offers AI Comparison
    {
      const sc = phoneScreens["06"];
      markHotspot(qpid(sc, "cZeQo"), "前往 Cedar & Pine 签约页", () => go("21"));
      markHotspot(qpid(sc, "U93SK"), "前往 Cedar & Pine 签约页", () => go("21"));
      markHotspot(qpid(sc, "sZiqD"), "前往 LoneStar (TX) 签约页", () => go("21"));
      markHotspot(qpid(sc, "wOy9F"), "在 Chrome Custom Tabs 打开 LoneStar", () => go("21"));
      markHotspot(qpid(sc, "I7CoNA"), "追问同时查看两家是否影响信用分", () => {
        showToast("Bara: Checking both pre-accepted links uses soft checks only. A hard inquiry only happens on the single lender site where you sign a final loan contract.", 3800);
      });
      markHotspot(qpid(sc, "H9UlXZ"), "向 Bara 继续追问已获批报价细节", () => {
        showToast("Bara: Cedar locks a fixed 15.50% APR ($3,336 total), while LoneStar confirms final CAB schedule on its portal.", 3400);
      });
    }

    // 07: Bara Pure Text Keyboard + Live Input + SSN Guardrail Trigger
    {
      const sc = phoneScreens["07"];
      const sparkTextBox = qpid(sc, "UOv0h");
      let liveInput = null;
      if (sparkTextBox) {
        // Replace static text leaf with a real interactive <input> so users can actually type!
        const textLeaf = getTextLeaves(sparkTextBox)[0];
        if (textLeaf) {
          liveInput = document.createElement("input");
          liveInput.type = "text";
          liveInput.maxLength = 300;
          liveInput.className = "cb-live-text-input";
          liveInput.value = state.typedPrompt;
          liveInput.placeholder = "Describe amount, goal & monthly budget…";
          textLeaf.textContent = "";
          textLeaf.appendChild(liveInput);
          // Hide static blinking caret sibling if present
          const caret = sparkTextBox.querySelector('[data-pencil-name="Text Caret"]');
          if (caret) caret.style.display = "none";

          liveInput.addEventListener("input", () => {
            state.typedPrompt = liveInput.value;
          });
          liveInput.addEventListener("keydown", (ev) => {
            if (ev.key === "Enter") {
              ev.preventDefault();
              submitBaraPrompt();
            }
          });
        }
      }

      function setPromptValue(val) {
        state.typedPrompt = val;
        if (liveInput) liveInput.value = val;
      }

      function submitBaraPrompt() {
        const val = (liveInput ? liveInput.value : state.typedPrompt).trim();
        if (!val) {
          showToast("请输入借款需求或点选上方示例句");
          return;
        }
        if (hasSensitiveNumbers(val)) {
          go("35");
          showToast("🛡 触发本地实时安全护栏：疑似 9 位 SSN / 银行账号已被原地阻断脱敏，未外发至大模型！", 3400);
          return;
        }
        parseNaturalLanguageToState(val);
        go("08");
      }

      // Example Bento Cards
      const bento = qpid(sc, "OukHC");
      if (bento) {
        const examples = [
          "I need $3,000 to pay off cards, can pay around $150 a month",
          "Need $2,000 emergency cash, fair credit",
          "Need $6,000 for home repair, lowest total cost"
        ];
        Array.from(bento.children).forEach((card, idx) => {
          markHotspot(card, "点选填入示例句", () => {
            setPromptValue(examples[idx] || examples[0]);
            parseNaturalLanguageToState(state.typedPrompt);
            showToast("已填入示例需求，点击右下角 Send ↵ 查看 AI 五项理解确认卡");
          });
        });
      }

      // Quick Modifiers (+ Fair credit / + Pay off in 24 mos)
      markHotspot(qpid(sc, "ZMbfV"), "追加信用自评描述", () => {
        setPromptValue((state.typedPrompt + ", fair credit").trim());
      });
      markHotspot(qpid(sc, "Igj5b"), "追加期望期限描述", () => {
        setPromptValue((state.typedPrompt + ", pay off in 24 mos").trim());
      });

      // Or pick cards ›
      markHotspot(qpid(sc, "EVIEs"), "切换回结构化卡片点选", () => go("10"));

      // Send buttons (input pill arrow + Gboard Send ↵)
      markHotspot(qpid(sc, "WYUAs"), "发送需求由 Bara 解析五项确认卡", submitBaraPrompt);
      markHotspot(qpid(sc, "L3OrCG"), "发送需求由 Bara 解析五项确认卡", submitBaraPrompt);

      // Interactive Gboard keys
      const kb = qpid(sc, "QDQGa");
      if (kb) {
        kb.querySelectorAll('[data-pencil-name^="Key "]').forEach((kEl) => {
          const kn = kEl.dataset.pencilName.replace("Key ", "");
          if (kn === "Send ↵") return;
          markHotspot(kEl, "输入字符", () => {
            if (kn === "⌫") setPromptValue(state.typedPrompt.slice(0, -1));
            else if (kn === "English") setPromptValue(state.typedPrompt + " ");
            else if (kn === "?123") {
              setPromptValue("My score is 620, SSN 123-45-6789");
              showToast("已模拟填入含 9 位 SSN 的文本，点击 Send 即可测试 35 本地脱敏拦截！");
            } else if (kn.length === 1 && kn !== "⇧") {
              setPromptValue(state.typedPrompt + kn);
            }
          });
        });
      }
    }

    // 08: AI 5-Item Understanding Confirmation Card
    {
      const sc = phoneScreens["08"];
      ["AD1fQ", "er7Z1", "drbme", "VELbT", "kWmZt"].forEach((rid) => {
        markHotspot(qpid(sc, rid), "点击打开移动端底部单行编辑坞 (09)", () => go("09"));
      });
      markHotspot(qpid(sc, "vAeNp"), "自然语言快捷修改金额为 $2,500", () => {
        state.loanAmount = 2500;
        syncDynamicValuesToScreen("08");
        showToast("✓ 已仅更新 Loan amount 为 $2,500，其余未提及项保持不变");
      });
      markHotspot(qpid(sc, "OFYWr"), "自然语言补充信用自评为 Fair", () => {
        state.creditLabel = "Fair (580–659)";
        syncDynamicValuesToScreen("08");
        showToast("✓ 已更新 Estimated credit 为 Fair (580–659)，确认后将直接跳过 Step 1–3！");
      });
      markHotspot(qpid(sc, "OleNm"), "确认理解无误，自动跳过已回答步骤", () => {
        if (state.creditLabel === "Ask me next") {
          go("12");
          showToast("已自动跳过 Step 1 金额与 Step 2 偏好，仅追问缺失的自评信用！");
        } else {
          go("13");
          showToast("五项需求已全部确认，直接跳至 Step 4 示例比价！");
        }
      });
    }

    // 09: Bottom-Docked Mobile Single-Row Editor
    {
      const sc = phoneScreens["09"];
      const valDisplay = qpid(sc, "vXA3H");
      const chips = [
        { id: "SN6QH", label: "Up to $100 / mo", raw: "$100 per month" },
        { id: "iE3V5", label: "Up to $150 / mo", raw: "$150 per month" },
        { id: "P96VU", label: "Up to $200 / mo", raw: "$200 per month" },
        { id: "ZyP9D", label: "No monthly limit", raw: "No monthly limit" }
      ];
      chips.forEach((c) => {
        const el = qpid(sc, c.id);
        markHotspot(el, "选择预设月供预算：" + c.label, () => {
          state.monthlyBudget = c.label;
          if (valDisplay) {
            const leaf = findFirstLeaf(valDisplay) || valDisplay;
            leaf.textContent = c.raw;
          }
          setConfirmRowValue(qpid(sc, "N6ZSbA"), c.label);
          chips.forEach((other) => {
            const oEl = qpid(sc, other.id);
            if (!oEl) return;
            const active = other.id === c.id;
            oEl.style.backgroundColor = active ? "#E6F4EC" : "#F5F0E5";
            oEl.style.borderColor = active ? "#1F4D3A" : "#E0D8C8";
          });
        });
      });
      const finishEdit = () => {
        go("08");
        showToast("✓ 已更新 Monthly budget 为 " + state.monthlyBudget);
      };
      markHotspot(qpid(sc, "Io43s"), "完成单行修改", finishEdit);
      markHotspot(qpid(sc, "geByf"), "完成单行修改", finishEdit);
      ["NlAIe", "h2SRM", "N1AQD7", "p75b5"].forEach((rid) => {
        markHotspot(qpid(sc, rid), "切换编辑行或返回确认卡", finishEdit);
      });
    }

    // 10: Step 1 Select Amount
    {
      const sc = phoneScreens["10"];
      markHotspot(qpid(sc, "sFIQa"), "返回首页重新选择借款用途", () => go("02"));
      const presetsWrap = qpid(sc, "vnEJd");
      const presetValues = [1000, 3000, 5000, 10000];
      if (presetsWrap) {
        Array.from(presetsWrap.children).forEach((pill, idx) => {
          markHotspot(pill, "选择金额 " + formatUSD(presetValues[idx] || 3000), () => {
            state.loanAmount = presetValues[idx] || 3000;
            Array.from(presetsWrap.children).forEach((pEl, j) => {
              const sel = j === idx;
              pEl.style.backgroundColor = sel ? "#E6F4EC" : "#F6F2E8";
              pEl.style.border = sel ? "1.5px solid #1F4D3A" : "1px solid #DFD7C7";
              pEl.style.boxShadow = "none";
              const tLeaf = findFirstLeaf(pEl);
              if (tLeaf) tLeaf.style.color = sel ? "#143327" : "#4A453D";
            });
            syncDynamicValuesToScreen("10");
          });
        });
      }
      markHotspot(qpid(sc, "CRF10"), "使用 Bara 文字同时设定金额与月供预算", () => {
        state.loanAmount = 3000;
        state.monthlyBudget = "Up to $150 / mo";
        go("08");
      });
      markHotspot(qpid(sc, "UHnhA"), "设定金额为 $2,500", () => {
        state.loanAmount = 2500;
        syncDynamicValuesToScreen("10");
      });
      markHotspot(qpid(sc, "BLTLJ"), "确认借款金额并进入 Step 2 还款偏好", () => go("11"));
    }

    // 11: Step 2 Repayment Priority (Radio Single-Select)
    {
      const sc = phoneScreens["11"];
      markHotspot(qpid(sc, "o9vb0Q"), "返回修改借款金额", () => go("10"));
      const cardIds = ["KcOtA", "a1D8Z", "AZBjT", "Ixr6s"];
      cardIds.forEach((cid) => {
        const card = qpid(sc, cid);
        markHotspot(card, "单选还款偏好并进入 Step 3", () => {
          cardIds.forEach((oid) => {
            const o = qpid(sc, oid);
            if (!o) return;
            o.style.backgroundColor = oid === cid ? "#E6F4EC" : "#FFFFFF";
            o.style.borderColor = oid === cid ? "#1F4D3A" : "#E3DDD0";
          });
          setTimeout(() => go("12"), 180);
        });
      });
      markHotspot(qpid(sc, "Vh3S3"), "按月供不超过 $150 推进", () => go("12"));
      markHotspot(qpid(sc, "A0DsjI"), "按 12 个月快速结清推进", () => go("12"));
    }

    // 12: Step 3 Self-Reported Credit (Radio Single-Select)
    {
      const sc = phoneScreens["12"];
      markHotspot(qpid(sc, "tAV7y"), "返回修改还款偏好", () => go("11"));
      const creditCards = [
        { id: "eSTML", label: "Excellent (720+)" },
        { id: "bc3pj", label: "Good (660–719)" },
        { id: "Wbar8", label: "Fair (580–659)" },
        { id: "AcVxQ", label: "Needs work (<580)" },
        { id: "iROBA", label: "Not sure" }
      ];
      creditCards.forEach((c) => {
        const card = qpid(sc, c.id);
        markHotspot(card, "单选自评信用：" + c.label, () => {
          state.creditLabel = c.label;
          creditCards.forEach((other) => {
            const o = qpid(sc, other.id);
            if (!o) return;
            o.style.backgroundColor = other.id === c.id ? "#E6F4EC" : "#FFFFFF";
            o.style.borderColor = other.id === c.id ? "#1F4D3A" : "#E3DDD0";
          });
          setTimeout(() => go("13"), 180);
        });
      });
      markHotspot(qpid(sc, "D6bk4"), "Bara 自动将 630 分换算为 Fair 档位并进入比价", () => {
        state.creditLabel = "Fair (580–659)";
        go("13");
        showToast("Bara 已将 630 分映射至 Fair (580–659) 档位（不保存原始分数）");
      });
      markHotspot(qpid(sc, "ZzQDr"), "了解不清楚信用分如何继续", () => {
        showToast("Bara: Choosing 'Not sure' is totally fine — we'll show illustrative examples across credit tiers with zero credit check.", 3400);
      });
    }

    // 13: Step 4a Example Comparison & Multi-Select + In-Stream Q&A Trigger
    {
      const sc = phoneScreens["13"];
      const picked = { WrETg: true, Ihacz: false, q0v1A: true };
      ["WrETg", "Ihacz", "q0v1A"].forEach((lid) => {
        const card = qpid(sc, lid);
        markHotspot(card, "勾选 / 取消勾选该候选机构", () => {
          picked[lid] = !picked[lid];
          const count = Object.values(picked).filter(Boolean).length;
          if (count === 0) {
            picked[lid] = true;
            showToast("请至少勾选 1 家候选机构以继续预审");
            return;
          }
          state.selectedCompareCount = count;
          card.style.backgroundColor = picked[lid] ? "#F4FAF6" : "#FFFFFF";
          card.style.borderColor = picked[lid] ? "#1F4D3A" : "#E2DACB";
          card.style.opacity = picked[lid] ? "1" : "0.78";
          syncDynamicValuesToScreen("13");
        });
      });
      markHotspot(qpid(sc, "LR3Vx"), "修改接收比价副本的邮箱", () => {
        showToast("邮箱已验证：alex.rivera@gmail.com（比价副本已发送）");
      });
      const askInStream = () => go("14");
      markHotspot(qpid(sc, "Fh1do"), "在主流程内追问：为什么 Cedar 总成本更低？（进入三点脉冲等待态 14）", askInStream);
      markHotspot(qpid(sc, "R5hN4"), "在主流程内追问：是否有提前还款违约金？（进入三点脉冲等待态 14）", askInStream);
      markHotspot(qpid(sc, "pT5rN"), "在主流程内发起多轮比价追问", askInStream);
      markHotspot(qpid(sc, "k5rLFl"), "确认已选候选机构，进入 Step 5 资料与软查询授权", () => go("16"));
    }

    // 14: Step 4b Bara 3-Dot Waiting Bubble
    {
      const sc = phoneScreens["14"];
      markHotspot(qpid(sc, "j5kBT"), "停止生成并返回比较卡", () => go("13"));
      markHotspot(qpid(sc, "uzNi7"), "无需等待回答，直接继续至 Step 5", () => go("16"));
      markHotspot(qpid(sc, "VVlMO"), "滚回上方机构比较卡", () => go("13"));
    }

    // 15: Step 4c Multi-Turn Q&A Complete + Auto-Collapsing Sticky Selection Bar
    {
      const sc = phoneScreens["15"];
      markHotspot(qpid(sc, "L7PiF"), "点击吸顶条返回上方机构多选卡片", () => go("13"));
      markHotspot(qpid(sc, "A5Zm8y"), "点击顶部吸顶条直接推进至 Step 5（无需滚回顶部）", () => go("16"));
      markHotspot(qpid(sc, "LCo5G"), "切换勾选 Brightpath", () => {
        go("13");
        showToast("已滚回比较卡，可点选切换 Brightpath Credit");
      });
      markHotspot(qpid(sc, "qKVjG"), "继续追问月供构成", () => {
        showToast("Bara: Cedar's $146/mo stays $4/mo under your $150/mo budget across all 24 installments.", 3200);
      });
    }

    // 16: Step 5 Profile Accordion Summary + 9-Digit SSN Soft Check + FCRA Consent
    {
      const sc = phoneScreens["16"];
      markHotspot(qpid(sc, "dvEI8"), "展开编辑 About you 分段资料", () => {
        showToast("分段 1/3 About you：Alex Rivera · DOB 04/18/1991 · Non-military（点击任意报错规范可见画板 36）");
      });
      markHotspot(qpid(sc, "lFFbm"), "展开编辑 Phone & home 分段资料", () => {
        showToast("分段 2/3 Phone & home：(512) 555-0142 · Austin, TX 78701（已命中德州直连允许州 TX）");
      });
      let ssnMasked = true;
      markHotspot(qpid(sc, "w3cqC"), "切换 9 位加密 SSN 明文/掩码核对", () => {
        ssnMasked = !ssnMasked;
        const leaves = getTextLeaves(qpid(sc, "w3cqC"));
        const ssnLeaf = leaves.find((l) => l.textContent.includes("6742"));
        if (ssnLeaf) ssnLeaf.textContent = ssnMasked ? "••• – •• – 6742" : "542 – 81 – 6742";
      });
      markHotspot(qpid(sc, "Z6u4Q"), "打开原生半屏 FCRA 与 E-Sign 协议条款抽屉 (17)", () => {
        go("17", { asOverlay: true });
      });
      markHotspot(qpid(sc, "r1TII"), "提交软查询授权并发起候选机构预审轮询 (32 → 18)", () => {
        go("32");
      });
    }

    // 17: Native Half-Screen Modal Policy Bottom Sheet
    {
      const sc = phoneScreens["17"];
      markHotspot(qpid(sc, "y2T7R"), "关闭半屏抽屉，返回原表单（勾选与输入状态完整保留）", closeOverlay);
      markHotspot(qpid(sc, "NJwdq"), "关闭协议抽屉并返回", closeOverlay);
    }

    // 18: Step 6a Prequalified Matched Providers Multi-Select
    {
      const sc = phoneScreens["18"];
      const sel = { SosQM: true, jc9Hs: true };
      ["SosQM", "jc9Hs"].forEach((id) => {
        const card = qpid(sc, id);
        markHotspot(card, "勾选 / 取消勾选该预审通过机构", () => {
          sel[id] = !sel[id];
          const c = Object.values(sel).filter(Boolean).length;
          if (c === 0) {
            sel[id] = true;
            showToast("请至少选择 1 家预审匹配机构继续");
            return;
          }
          state.selectedMatchedCount = c;
          card.style.opacity = sel[id] ? "1" : "0.72";
          card.style.borderColor = sel[id] ? "#1F4D3A" : "#E0D8C8";
          syncDynamicValuesToScreen("18");
        });
      });
      markHotspot(qpid(sc, "n37EZj"), "进入机构补充资料（含德州直连四组完整资料 19）", () => {
        if (sel.jc9Hs) {
          go("19");
        } else {
          go("20");
          showToast("仅选择 Cedar & Pine（无需德州补充字段），已直接完成投递！");
        }
      });
    }

    // 19: Step 6b Texas Direct Lender 4-Group Complete Supplement
    {
      const sc = phoneScreens["19"];
      // Interactive soft-mint pill selection inside all 4 Texas groups
      ["WGYB3", "CWXGh", "hGOcn", "l5sgCr"].forEach((gid) => {
        const grp = qpid(sc, gid);
        if (!grp) return;
        // Find horizontal rows of choice pills
        Array.from(grp.querySelectorAll("div")).forEach((row) => {
          if (row.children.length >= 2 && row.children.length <= 4) {
            const texts = Array.from(row.children).map((c) => c.textContent.trim());
            const isChoiceRow = texts.some((t) =>
              ["Driver's ID", "Checking", "Yes", "< 3 mos", "Fri, Dec 19"].includes(t)
            );
            if (isChoiceRow) {
              Array.from(row.children).forEach((pill) => {
                markHotspot(pill, "选择该项（严格采用 #E6F4EC 浅薄荷绿选中态，不与底部主按钮深绿撞色）", () => {
                  Array.from(row.children).forEach((sib) => {
                    const active = sib === pill;
                    sib.style.backgroundColor = active ? "#E6F4EC" : "#F6F2E8";
                    sib.style.borderColor = active ? "#1F4D3A" : "#E0D8C8";
                    sib.style.color = active ? "#143327" : "#4A453D";
                  });
                  const val = pill.textContent.trim();
                  if (val === "< 3 mos" || val === "No") {
                    showToast("⚠️ 德州小贷准入提示：LoneStar 要求工资直存且账户/当前工作满 3 个月（不符时仅移出德州，不影响 Cedar 提交）", 3600);
                  }
                });
              });
            }
          }
        });
      });
      markHotspot(qpid(sc, "l1J70"), "正式提交给所选的 2 家机构，查看逐家结果与 5s 自动跳转 (20)", () => go("20"));
      markHotspot(qpid(sc, "d8xbuu"), "跳过德州补充资料，仅提交给 Cedar & Pine", () => go("20"));
    }

    // 20: Step 6c Delivery Results & Live 5s Button Auto-Handoff
    {
      const sc = phoneScreens["20"];
      const barBlock = qpid(sc, "nQoL6");
      if (barBlock) {
        markHotspot(barBlock, "取消 5 秒自动打开跳转", () => {
          if (sc._cancelAutoOpen) sc._cancelAutoOpen();
        });
      }
      const openCustomTab = () => {
        clearAllTimers();
        state.homeState = "04";
        go("21");
      };
      markHotspot(qpid(sc, "jsKk7"), "在 Android Chrome Custom Tabs 打开 Cedar & Pine 签约页 (21)", openCustomTab);
      markHotspot(qpid(sc, "KwWGx"), "在 Android Chrome Custom Tabs 打开 LoneStar (TX) 签约页 (21)", openCustomTab);
      const authRow = qpid(sc, "fAIYL");
      if (authRow) {
        const btns = Array.from(authRow.children);
        markHotspot(btns[0] || authRow, "注册账户将获批报价保留 7 天（剔除 SSN 与银行账号）", () => go("26"));
        if (btns[1]) markHotspot(btns[1], "登录已有账户保存 7 天报价", () => go("30"));
      }
      markHotspot(qpid(sc, "G4Hsk"), "开启新一轮借款搜索", () => {
        state.homeState = "02";
        go("02");
      });
    }

    // 21: Android Chrome Custom Tabs Lender Contract Signing
    {
      const sc = phoneScreens["21"];
      const returnFromCustomTab = () => {
        state.homeState = "04";
        const prev = state.history[state.history.length - 1];
        if (prev === "04" || prev === "06" || prev === "20" || prev === "22") {
          goBack();
        } else {
          go("20");
        }
        showToast("已关闭 Chrome Custom Tab 返回 Credybara（原获批机构列表完整保留）");
      };
      markHotspot(qpid(sc, "kGBWv"), "关闭 Chrome Custom Tab 返回 Credybara", returnFromCustomTab);
      markHotspot(qpid(sc, "I6qpvz"), "关闭 Chrome Custom Tab 返回 Credybara", returnFromCustomTab);
      markHotspot(qpid(sc, "A7avQ"), "在合作机构自有站点审阅签署 TILA 借款合同", () => {
        state.homeState = "04";
        showToast("✓ 演示：合作机构自有站点负责最终 TILA 合同签署与放款；现返回 Credybara 首页状态 C", 3200);
        addTimer(() => go("04"), 1100);
      });
    }

    // 22: Fallback A — Partner Marketplaces Configured
    {
      const sc = phoneScreens["22"];
      markHotspot(qpid(sc, "IWiRt"), "取消自动跳转", () => {
        if (sc._cancelPartnerAuto) sc._cancelPartnerAuto();
      });
      markHotspot(qpid(sc, "t3WxaK"), "通过 302 短链在 Chrome Custom Tabs 打开 Round Sky", () => go("21"));
      markHotspot(qpid(sc, "gpp2E"), "通过 302 短链在 Chrome Custom Tabs 打开 Lead Stack Media", () => go("21"));
      markHotspot(qpid(sc, "u9iEmM"), "重新开始新的借款比价", () => go("02"));
    }

    // 23: Fallback B — All Declined & NO Partner Marketplace Configured
    {
      const sc = phoneScreens["23"];
      const trySmaller = () => {
        state.loanAmount = 1500;
        go("10");
        showToast("已保留 Step 1–5 全部资料并将金额调为 $1,500，确认后即可重新比价");
      };
      markHotspot(qpid(sc, "xfRHy"), "尝试更小借款金额（$1,500），保留已填资料", trySmaller);
      markHotspot(qpid(sc, "Thl2P"), "修改借款金额并保留已填资料", trySmaller);
      markHotspot(qpid(sc, "M9Ry8"), "返回核对税前收入、发薪周期或银行资料", () => go("16"));
      markHotspot(qpid(sc, "eAdfp"), "返回 Step 5 核对编辑个人资料", () => go("16"));
      markHotspot(qpid(sc, "AAIBp"), "从头开始新的搜索", () => go("02"));
    }

    // 24: Guest Account Tab
    {
      const sc = phoneScreens["24"];
      const heroCard = qpid(sc, "WHyEM");
      if (heroCard) {
        // Find Create account & Log in buttons inside WHyEM
        Array.from(heroCard.querySelectorAll("div")).forEach((d) => {
          const t = d.textContent.trim();
          if (t === "Create account" && d.children.length <= 2) {
            markHotspot(d, "进入两步邮箱验证码注册流程 (26)", () => go("26"));
          } else if (t === "Log in" && d.children.length <= 2) {
            markHotspot(d, "进入登录页与指纹/面容验证 (30)", () => go("30"));
          }
        });
      }
      markHotspot(qpid(sc, "wTCMA"), "登录后开启 7 天报价到期 Push 提醒", () => go("26"));
      markHotspot(qpid(sc, "jLYOD"), "查看合规利率披露、CCPA 隐私与 FCRA 政策抽屉", () => go("17", { asOverlay: true }));
    }

    // 25: Signed-In Account Tab
    {
      const sc = phoneScreens["25"];
      markHotspot(qpid(sc, "rOx1n"), "退出登录，切换回未登录访客态 Account (24)", () => {
        state.isSignedIn = false;
        go("24");
        showToast("已安全退出登录，Account Tab 已切换为访客态");
      });
      const secTray = qpid(sc, "xWfoE");
      if (secTray) {
        Array.from(secTray.children).forEach((row) => {
          markHotspot(row, "切换安全或提醒开关", () => {
            const on = row.dataset.toggledOff !== "1";
            row.dataset.toggledOff = on ? "1" : "0";
            row.style.opacity = on ? "0.68" : "1";
            showToast(on ? "已关闭该项开关" : "✓ 已开启该项安全/提醒开关");
          });
        });
      }
      markHotspot(qpid(sc, "zFbn7"), "打开合规披露与隐私政策抽屉", () => go("17", { asOverlay: true }));
    }

    // 26: Registration State A (Before Sending OTP)
    {
      const sc = phoneScreens["26"];
      markHotspot(qpid(sc, "CFS0s"), "切换至老用户登录页 (30)", () => go("30"));
      markHotspot(qpid(sc, "qkaxO"), "发送 6 位邮箱验证码，进入 42s 倒计时输入态 (27)", () => {
        go("27");
        showToast("✓ 6 位验证码已发送至 alex.rivera@gmail.com");
      });
    }

    // 27: Registration State B (42s Countdown & OTP Entry)
    {
      const sc = phoneScreens["27"];
      markHotspot(qpid(sc, "uwQDx"), "切换至登录页", () => go("30"));
      markHotspot(qpid(sc, "LJESW"), "返回修改注册邮箱 (26)", () => go("26"));
      markHotspot(qpid(sc, "f9K5t7"), "快进至倒计时结束与填满校验态 (28)", () => go("28"));
      markHotspot(qpid(sc, "AqCYe"), "点击填满 6 位验证码进入完成态 (28)", () => go("28"));
      const pad = qpid(sc, "P4thsj");
      if (pad) {
        pad.querySelectorAll('[data-pencil-name^="Key "]').forEach((k) => {
          if (k.dataset.pencilName.includes("Return")) return;
          markHotspot(k, "输入数字验证码", () => go("28"));
        });
      }
    }

    // 28: Registration State C (Cooldown Ended · Borderless Plain-Text Resend + Verify)
    {
      const sc = phoneScreens["28"];
      markHotspot(qpid(sc, "ByMKI"), "切换至登录页", () => go("30"));
      markHotspot(qpid(sc, "x8vuXx"), "返回修改注册邮箱 (26)", () => go("26"));
      const otpCard = qpid(sc, "b9fbeN");
      if (otpCard) {
        Array.from(otpCard.querySelectorAll("div")).forEach((d) => {
          const t = d.textContent.trim();
          if (t.includes("Resend code") && d.children.length <= 2) {
            markHotspot(d, "点击无边框纯文字重发验证码，重新进入倒计时态 (27)", () => {
              go("27");
              showToast("↻ 新的 6 位验证码已重发，重新进入倒计时");
            });
          } else if (t.includes("Verify & create account") && d.children.length <= 2) {
            markHotspot(d, "验证通过并创建账户，弹出指纹与面容开启引导 (29)", () => go("29"));
          }
        });
      }
      markHotspot(qpid(sc, "pzG2z"), "完成验证码核验，进入指纹与面容开启引导 (29)", () => go("29"));
    }

    // 29: Post-Auth Biometric Fingerprint & Face Opt-In Sheet
    {
      const sc = phoneScreens["29"];
      markHotspot(qpid(sc, "lZY67"), "调用系统 BiometricPrompt 绑定 Keystore（零相机权限弹窗）", () => {
        state.isSignedIn = true;
        state.biometricsEnabled = true;
        state.homeState = "04";
        go("25");
        showToast("✓ 已开启 Android 指纹与面容解锁（基于 USE_BIOMETRIC 系统隔离验证，7 天报价已加密绑定）", 3400);
      });
      markHotspot(qpid(sc, "l88G4"), "暂不开启，直接进入已登录账户页（后续可在 Account 随时开启）", () => {
        state.isSignedIn = true;
        go("25");
      });
    }

    // 30: Login with Android Native BiometricPrompt (Fingerprint & Face Dual-Modality)
    {
      const sc = phoneScreens["30"];
      const passBio = (modeName) => {
        state.isSignedIn = true;
        state.homeState = "04";
        go("04");
        showToast("✓ Android BiometricPrompt " + modeName + "验证通过，已解锁保存的 7 天有效报价！");
      };
      markHotspot(qpid(sc, "b4MMTX"), "模拟指纹传感器验证通过", () => passBio("指纹"));
      markHotspot(qpid(sc, "pYJdD"), "模拟前置面容识别验证通过", () => passBio("面容"));
      markHotspot(qpid(sc, "OSwjl"), "切换至创建新账户 (26)", () => go("26"));
      markHotspot(qpid(sc, "DBK1z"), "忘记密码？发送重置邮件 (31)", () => go("31"));
      const hideBioSheet = () => {
        const sheet = qpid(sc, "H250k");
        if (sheet) {
          sheet.style.display = sheet.style.display === "none" ? "" : "none";
          showToast("已收起生物识别面板，回退至邮箱密码输入（再次点击登录卡可重新拉起）");
        }
      };
      markHotspot(qpid(sc, "peSpB"), "取消生物识别，回退密码输入", hideBioSheet);
      markHotspot(qpid(sc, "l1zxa"), "使用密码登录", hideBioSheet);
      markHotspot(qpid(sc, "jTjG8"), "密码登录或找回密码", () => go("31"));
    }

    // 31: Forgot Password Reset Link Sent Confirmation
    {
      const sc = phoneScreens["31"];
      markHotspot(qpid(sc, "wafpu"), "点击纯文字重发重置密码邮件", () => {
        showToast("↻ 若该邮箱已注册，新的密码重置链接已重新发出");
      });
      markHotspot(qpid(sc, "qvNcd"), "返回登录页 (30)", () => go("30"));
    }

    // 32: Step 6 Precheck Polling Waiting State
    {
      const sc = phoneScreens["32"];
      markHotspot(qpid(sc, "XDfXv"), "幂等查询当前申请单预审状态（不重复外发）", () => go("18"));
    }

    // 33: Connection Timeout / Offline Non-Credit-Decision Reassurance
    {
      const sc = phoneScreens["33"];
      markHotspot(qpid(sc, "yncvU"), "恢复网络后幂等重试查询原申请单", () => go("32"));
      markHotspot(qpid(sc, "CecvL"), "返回首页（草稿已安全保存在本机状态 B）", () => {
        state.homeState = "03";
        go("03");
      });
    }

    // 34: Precheck No-Match without Partner Marketplace
    {
      const sc = phoneScreens["34"];
      const adjustAmt = () => {
        state.loanAmount = 1500;
        go("10");
        showToast("已将借款金额调整为更容易匹配的 $1,500，个人资料完整保留");
      };
      markHotspot(qpid(sc, "Sh8Qe"), "调低借款金额重新匹配", adjustAmt);
      markHotspot(qpid(sc, "y0OGOF"), "修改借款金额", adjustAmt);
      markHotspot(qpid(sc, "FAmkY"), "核对编辑税前月收入与居住邮编", () => go("16"));
      markHotspot(qpid(sc, "QN2SJ"), "从头发起新的借款查询", () => go("02"));
    }

    // 35: AI Input Local SSN & Bank Number Redaction Guardrail
    {
      const sc = phoneScreens["35"];
      markHotspot(qpid(sc, "HsGkN"), "敏感 SSN 已在本地安全剥离，带着已识别的 Fair credit 继续进入比价 (13)", () => {
        state.creditLabel = "Fair (580–659)";
        go("13");
      });
      markHotspot(qpid(sc, "YiMTk"), "返回纯文字输入页重新编辑", () => go("07"));
    }

    // 36: Form Field & OTP Validation Error Specification
    {
      const sc = phoneScreens["36"];
      markHotspot(qpid(sc, "gkvcQ"), "点击纯文字重发新的 6 位验证码", () => {
        showToast("↻ 新验证码已发送，输入框开始编辑后赤陶红错误提示自动消除");
      });
      markHotspot(qpid(sc, "ewnge"), "修正高亮字段并回到正常授权态 (16)", () => {
        go("16");
        showToast("✓ 字段格式已全部修正通过");
      });
    }
  }

  // Build Left & Right Workbench Panels + 9x4 Canvas Labels
  function buildWorkbenchPanels() {
    // 1. Scenarios list
    const scBox = document.getElementById("cbScenarioList");
    if (scBox) {
      SCENARIOS.forEach((s) => {
        const btn = document.createElement("button");
        btn.className = "cb-scenario-btn";
        btn.dataset.scStart = s.start;
        btn.innerHTML =
          '<div class="cb-sc-title"><span>' + s.title + '</span><span>›</span></div>' +
          '<div class="cb-sc-desc">' + s.desc + "</div>";
        btn.addEventListener("click", () => {
          setViewMode("phone");
          if (s.id === "home_4") state.homeState = "04";
          if (s.id === "main") state.homeState = "02";
          go(s.start);
        });
        scBox.appendChild(btn);
      });
    }

    // 2. Home 4-State & Precheck Outcome Quick Toggles
    document.querySelectorAll("[data-jump-screen]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setViewMode("phone");
        go(btn.dataset.jumpScreen);
      });
    });

    // 3. Right Panel 36-Screen Grouped Directory
    const dirContainer = document.getElementById("cbDirectoryContainer");
    if (dirContainer) {
      DIRECTORY_GROUPS.forEach((grp) => {
        const wrap = document.createElement("div");
        wrap.className = "cb-dir-group";
        const h = document.createElement("div");
        h.className = "cb-dir-group-title";
        h.textContent = grp.title;
        wrap.appendChild(h);

        const grid = document.createElement("div");
        grid.className = "cb-dir-grid";
        grp.ids.forEach((num) => {
          const full = screenTitles[num] || num;
          const shortTitle = full.replace(/^\d{2}\s*·\s*/, "");
          const item = document.createElement("button");
          item.className = "cb-dir-item";
          item.dataset.dirNum = num;
          item.title = full;
          item.innerHTML =
            '<span class="cb-dir-num">' + num + "</span>" +
            '<span class="cb-dir-text">' + shortTitle + "</span>";
          item.addEventListener("click", () => {
            document.body.classList.remove("mobile-drawer-open");
            setViewMode("phone");
            go(num);
          });
          grid.appendChild(item);
        });
        wrap.appendChild(grid);
        dirContainer.appendChild(wrap);
      });
    }
  }

  function updateInspectorUI() {
    const activeNum = state.overlayScreen || state.currentScreen;
    const fullTitle = screenTitles[activeNum] || activeNum;
    const numEl = document.getElementById("cbActiveNum");
    const titleEl = document.getElementById("cbActiveTitle");
    const noteEl = document.getElementById("cbActiveNote");
    const counterEl = document.getElementById("cbStepCounter");

    if (numEl) numEl.textContent = "画板 " + activeNum + " / 36" + (state.overlayScreen ? " · 半屏弹层" : "");
    if (titleEl) titleEl.textContent = fullTitle.replace(/^\d{2}\s*·\s*/, "");
    if (noteEl) noteEl.textContent = SCREEN_NOTES[activeNum] || "";
    if (counterEl) counterEl.textContent = activeNum + " / 36";

    document.querySelectorAll(".cb-dir-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.dirNum === activeNum);
    });
    document.querySelectorAll("[data-jump-screen]").forEach((b) => {
      b.classList.toggle("active", b.dataset.jumpScreen === activeNum);
    });
  }

  // Setup 9x4 Full Canvas Mode (zoom + click any screen to launch interactive phone at that screen)
  function initFullCanvasMode(canvasStage) {
    const stageFullW = 1770;
    const stageFullH = 8524;
    const stageWrap = document.getElementById("cb-canvas-stage-wrap");
    const jumps = document.getElementById("cbCanvasJumps");
    const aiSet = new Set(["07", "08", "09", "14", "15"]);
    const stateSet = new Set(["22", "23", "29", "31", "32", "33", "34", "35", "36"]);

    const boards = Array.from(canvasStage.children)
      .filter((el) => el.dataset && el.dataset.pencilName)
      .sort((a, b) => (parseInt(a.dataset.pencilName.slice(0, 2), 10) || 99) - (parseInt(b.dataset.pencilName.slice(0, 2), 10) || 99));

    boards.forEach((el) => {
      const nm = el.dataset.pencilName;
      const num = nm.slice(0, 2);
      const isHome = nm.includes("启动页") || nm.includes("首页-状态") || num === "06";
      const isAi = aiSet.has(num);
      const isSt = stateSet.has(num);

      const lbl = document.createElement("div");
      lbl.className = "cb-artboard-label" + (isHome ? " is-home" : isAi ? " is-ai" : isSt ? " is-state" : "");
      lbl.textContent = nm + "  ▶";
      lbl.title = "点击进入该页交互体验：" + nm;
      lbl.style.left = el.style.left;
      lbl.style.top = (parseInt(el.style.top, 10) - 36) + "px";
      const openInPhone = () => {
        setViewMode("phone");
        go(num);
        showToast("已从全景画布切入画板 " + num + " 交互体验");
      };
      lbl.addEventListener("click", openInPhone);
      el.addEventListener("click", openInPhone);
      el.title = "点击在手机交互模拟器中体验此页面（画板 " + num + "）";
      canvasStage.appendChild(lbl);

      if (jumps) {
        const jb = document.createElement("button");
        jb.textContent = num;
        jb.title = nm;
        jb.addEventListener("click", () => {
          const rect = el.getBoundingClientRect();
          window.scrollTo({ top: window.scrollY + rect.top - 100, behavior: "smooth" });
        });
        jumps.appendChild(jb);
      }
    });

    function setCanvasZoom(mode) {
      const availW = Math.max(340, document.documentElement.clientWidth - 64);
      const z = mode === "fit" ? Math.min(1, Math.max(0.3, availW / stageFullW)) : parseFloat(mode);
      canvasStage.style.transform = "scale(" + z + ")";
      if (stageWrap) {
        stageWrap.style.width = Math.ceil(stageFullW * z) + "px";
        stageWrap.style.height = Math.ceil((stageFullH + 80) * z) + "px";
      }
      document.querySelectorAll(".cb-canvas-zoom button").forEach((b) => {
        b.classList.toggle("active", b.dataset.cz === String(mode));
      });
    }

    document.querySelectorAll(".cb-canvas-zoom button").forEach((b) => {
      b.addEventListener("click", () => setCanvasZoom(b.dataset.cz));
    });

    window.addEventListener("resize", () => {
      fitPhoneScale();
      if (state.viewMode === "canvas") {
        const act = document.querySelector(".cb-canvas-zoom button.active");
        if (act && act.dataset.cz === "fit") setCanvasZoom("fit");
      }
    });

    window._setCanvasZoom = setCanvasZoom;
  }

  function setViewMode(mode) {
    state.viewMode = mode === "canvas" ? "canvas" : "phone";
    document.body.setAttribute("data-view-mode", state.viewMode);
    document.getElementById("btnModePhone").classList.toggle("active", state.viewMode === "phone");
    document.getElementById("btnModeCanvas").classList.toggle("active", state.viewMode === "canvas");
    if (state.viewMode === "canvas" && window._setCanvasZoom) {
      clearAllTimers();
      window._setCanvasZoom("fit");
    } else {
      fitPhoneScale();
      runScreenEnterEffects(state.currentScreen);
    }
    syncUrlHash();
  }

  function fitPhoneScale() {
    const wrap = document.getElementById("cbPhoneScaleWrap");
    if (!wrap) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw <= 768) {
      const s = Math.min(1, vw / 390);
      wrap.style.transform = "scale(" + s.toFixed(4) + ")";
      wrap.style.height = Math.ceil(844 * s) + "px";
      return;
    }
    const availH = Math.max(540, vh - 124);
    const s = Math.min(1, availH / 868);
    wrap.style.transform = "scale(" + s.toFixed(4) + ")";
    wrap.style.height = Math.ceil(868 * s) + "px";
  }

  function syncUrlHash() {
    const num = state.overlayScreen || state.currentScreen;
    const nextHash = state.viewMode === "canvas" ? "#mode=canvas" : "#s=" + num;
    if (location.hash !== nextHash) {
      history.replaceState(null, "", nextHash);
    }
  }

  function readInitialHash() {
    const h = location.hash || "";
    if (h.includes("mode=canvas")) {
      setViewMode("canvas");
      return;
    }
    const m = h.match(/s=(\d{2})/);
    if (m && phoneScreens[m[1]]) {
      go(m[1], { noHistory: true });
    } else {
      go("01", { noHistory: true });
    }
  }

  // Bootstrap on DOM ready
  document.addEventListener("DOMContentLoaded", function () {
    const canvasStage = document.getElementById("cb-canvas-stage");
    const phoneHost = document.getElementById("cb-phone-screen-host");
    if (!canvasStage || !phoneHost) return;

    // Clone all 36 artboards from canvasStage into interactive phoneHost
    Array.from(canvasStage.children).forEach((el) => {
      const nm = el.dataset && el.dataset.pencilName;
      if (!nm || !/^\d{2}\s*·/.test(nm)) return;
      const num = nm.slice(0, 2);
      screenTitles[num] = nm;
      const clone = el.cloneNode(true);
      clone.style.left = "0px";
      clone.style.top = "0px";
      phoneHost.appendChild(clone);
      phoneScreens[num] = clone;
    });

    wireAllPhoneHotspots();
    buildWorkbenchPanels();
    initFullCanvasMode(canvasStage);
    fitPhoneScale();

    // Topbar & Prev/Next Controls
    document.getElementById("btnModePhone").addEventListener("click", () => setViewMode("phone"));
    document.getElementById("btnModeCanvas").addEventListener("click", () => setViewMode("canvas"));

    const btnHot = document.getElementById("btnToggleHotspots");
    if (btnHot) {
      btnHot.addEventListener("click", () => {
        const on = document.body.classList.toggle("show-hotspots");
        btnHot.classList.toggle("active", on);
      });
    }

    const btnReset = document.getElementById("btnResetProto");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        state.history = [];
        state.homeState = "02";
        state.isSignedIn = false;
        state.loanGoal = "Pay off cards";
        state.loanAmount = 3000;
        state.monthlyBudget = "Up to $150 / mo";
        state.creditLabel = "Ask me next";
        setViewMode("phone");
        go("01", { noHistory: true });
        showToast("↺ 已重置体验状态，从 01 品牌开屏页重新开始");
      });
    }

    const btnMobileDir = document.getElementById("btnMobileDrawer");
    if (btnMobileDir) {
      btnMobileDir.addEventListener("click", () => {
        document.body.classList.toggle("mobile-drawer-open");
      });
    }

    document.getElementById("btnPrevScreen").addEventListener("click", () => {
      const cur = parseInt(state.currentScreen, 10) || 1;
      const prev = String(cur <= 1 ? 36 : cur - 1).padStart(2, "0");
      go(prev);
    });
    document.getElementById("btnNextScreen").addEventListener("click", () => {
      const cur = parseInt(state.currentScreen, 10) || 1;
      const nxt = String(cur >= 36 ? 1 : cur + 1).padStart(2, "0");
      go(nxt);
    });

    // Keyboard shortcuts: H for hotspot highlight, Left/Right arrows when not typing in input
    document.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.key === "h" || e.key === "H") {
        const on = document.body.classList.toggle("show-hotspots");
        if (btnHot) btnHot.classList.toggle("active", on);
      } else if (e.key === "Escape" && state.overlayScreen) {
        closeOverlay();
      } else if (e.key === "ArrowLeft" && state.viewMode === "phone") {
        const cur = parseInt(state.currentScreen, 10) || 1;
        go(String(cur <= 1 ? 36 : cur - 1).padStart(2, "0"));
      } else if (e.key === "ArrowRight" && state.viewMode === "phone") {
        const cur = parseInt(state.currentScreen, 10) || 1;
        go(String(cur >= 36 ? 1 : cur + 1).padStart(2, "0"));
      }
    });

    readInitialHash();
  });
})();
