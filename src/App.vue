<template>
  <div class="w-full h-screen m-auto flex justify-center" :class="isPc ? 'app-bg' : 'app-bg-m'">
    <div v-if="loginFlag" class="overflow-y-scroll h-min-[900px] m-auto">
      <!-- 登录页面 -->
      <!-- <img src="./assets/images/Login/login-new.png" class="pc:w-[53%] w-[80%] m-auto -mt-8" alt="" /> -->
      <img src="./assets/images/NewUI/AE_logo.png" class="pc:w-[55%] w-[100%] m-auto pc:-mt-[28rem] -mt-12" alt="" />
      <Login class="w-full m-auto z-10 mobile:-mt-[12rem]" :isPc="isPc" />
    </div>
    <!-- 登录页面切换语言 -->
    <div v-if="loginFlag" class="absolute z-[9999] top-0 right-10 w-[15rem]">
      <el-select v-model="currentLanguage" class="language-select" @change="LanguageClick">
        <template #prefix>
          <span> <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g id="icon_16_CH">
                <path id="Vector"
                  d="M12.0447 6.8727L12.0058 6.79492H10.5669L7.61133 15.0005H9.24466L10.0224 12.8227H12.5891L13.3669 15.0005H15.0002L12.0447 6.8727ZM11.9669 11.1505H10.6058L11.2669 9.28381L11.9669 11.1505Z"
                  fill="#4C9BEA" />
                <path id="Vector_2"
                  d="M7.72778 11.3444L8.31111 9.78889L8.23333 9.75C7.72778 9.4 7.22222 9.01111 6.79444 8.58333C7.84444 7.26111 8.62222 5.78333 9.12778 4.11111H10.45V2.43889H6.44444V1H4.92778V2.43889H1V4.11111H7.49444C7.06667 5.31667 6.48333 6.40556 5.70556 7.37778C5.23889 6.75556 4.81111 6.09444 4.46111 5.39444L4.42222 5.35556H2.75L2.82778 5.51111C3.29444 6.63889 3.91667 7.65 4.65556 8.58333C3.64444 9.55556 2.51667 10.2556 1.27222 10.6833L1.15556 10.7222L1.54444 12.3167L1.66111 12.2778C3.17778 11.7722 4.53889 10.9167 5.70556 9.75C6.28889 10.3333 6.95 10.8389 7.65 11.2667L7.72778 11.3444Z"
                  fill="white" />
              </g>
            </svg>
          </span>
        </template>
        <el-option v-for="item in languageOptions" :key="item.id" :label="item.value" :value="item.id">
        </el-option>
      </el-select>
    </div>


    <div v-if="!loginFlag" :class="isPc ? 'w-full min-h-[900px] overflow-y-scroll' : ''">
      <div v-show="isPc" class="flex items-center justify-between py-4 px-8 cursor-pointer relative z-[99]">
        <!-- <img src="./assets/images/Assets/logo.svg" class="w-[20rem]" /> -->
        <div class="flex items-center gap-6" @click="assistantClick" @click.stop>
          <img src="./assets/images/NewUI/logo-new.png" class="w-[6.3rem]" />
          <div class="flex items-center gap-6 text-white text-[3rem]">
            AlterEgo
            <img src="./assets/images/NewUI/icon_8_upwardsA.png" class="w-5" />
          </div>
        </div>
        <div class="flex gap-16">
          <div class="flex gap-16 justify-center items-center">
            <div class="flex items-center gap-3 text-[2.5rem] text-white text-center cursor-pointer"
              @click="openUrl('https://x.com/AlterEgo_0101')">
              <img src="./assets/images/Home/icon_32_twitter.svg" class="w-16" />
              <div>{{ $t('home.icon_A') }}</div>
            </div>
            <!-- <div class="flex items-center gap-3 text-[2.5rem] text-white text-center cursor-pointer" @click="">
              <img src="./assets/images/Home/icon_32_tgchannel.svg" class="w-16" />
              <div>{{ $t('home.icon_B') }}</div>
            </div>
            <div class="flex items-center gap-3 text-[2.5rem] text-white text-center cursor-pointer" @click="">
              <img src="./assets/images/Home/icon_32_tggroup.svg" class="w-16" />
              <div>{{ $t('home.icon_C') }}</div>
            </div> -->
          </div>
          <div ref="triggerRef" class="flex items-center gap-16 text-[2.1rem]" @click="loginClick">
            <div class="flex items-center gap-4">
              <img src="./assets/images/NewUI/icon_24_avatarA.png" class="w-[3.9rem]" />
              <div class="text-white">{{ userName.length > 11 ? `${userName.slice(0, 4)}...${userName.slice(-4)}` :
                userName }}
              </div>
              <img src="./assets/images/Assets/icon_8_aownwards@2x.png" class="ml-2 w-6" />
            </div>
          </div>
        </div>

      </div>
      <div v-show="isPc && isFlag" ref="popupRef"
        class="absolute w-[20rem] right-10 text-[2.1rem] py-4 px-6 backdrop-blur-lg bg-white/20 text-[var(--color-white)] rounded-xl z-20">
        <div class="flex items-center gap-4 py-4">
          <img src="./assets/images/NewUI/icon_20_point.svg" />
          {{ $t('login.points') }}: <span class="text-[#19DAFE]">{{ parseInt(coin) }}</span>
        </div>
        <!-- <div class="flex items-center gap-4 py-4 cursor-pointer" @click="rechargeClick">
          <img src="./assets/images/Login/icon_20_recharge.svg" />
          {{ $t('login.recharge') }}
        </div> -->
        <div class="flex items-center gap-4 py-4 cursor-pointer" @click="inviteClick">
          <img src="./assets/images/NewUI/icon_20_invite.svg" />
          {{ $t('login.invite') }}
        </div>
        <div class="flex items-center gap-4 py-1 cursor-pointer">
          <el-select v-model="currentLanguage" class="language-select" @change="LanguageClick">
            <template #prefix>
              <span> <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g id="Icon/16/CH">
                    <g id="icon_16_CH">
                      <path id="Vector"
                        d="M12.0447 6.87465L12.0058 6.79688H10.5669L7.61133 15.0024H9.24466L10.0224 12.8247H12.5891L13.3669 15.0024H15.0002L12.0447 6.87465ZM11.9669 11.1524H10.6058L11.2669 9.28576L11.9669 11.1524Z"
                        fill="#19DAFE" />
                      <path id="Vector_2"
                        d="M7.72778 11.3444L8.31111 9.78889L8.23333 9.75C7.72778 9.4 7.22222 9.01111 6.79444 8.58333C7.84444 7.26111 8.62222 5.78333 9.12778 4.11111H10.45V2.43889H6.44444V1H4.92778V2.43889H1V4.11111H7.49444C7.06667 5.31667 6.48333 6.40556 5.70556 7.37778C5.23889 6.75556 4.81111 6.09444 4.46111 5.39444L4.42222 5.35556H2.75L2.82778 5.51111C3.29444 6.63889 3.91667 7.65 4.65556 8.58333C3.64444 9.55556 2.51667 10.2556 1.27222 10.6833L1.15556 10.7222L1.54444 12.3167L1.66111 12.2778C3.17778 11.7722 4.53889 10.9167 5.70556 9.75C6.28889 10.3333 6.95 10.8389 7.65 11.2667L7.72778 11.3444Z"
                        fill="white" />
                    </g>
                  </g>
                </svg>



              </span>
            </template>
            <el-option v-for="item in languageOptions" :key="item.id" :label="item.value" :value="item.id">
            </el-option>
          </el-select>
        </div>
        <!-- <div class="flex items-center gap-4 py-4 cursor-pointer" @click="guideClick">
          <img src="./assets/images/Login/icon_20_help.svg" />
          {{ $t('login.guide') }}
        </div> -->
        <div class="flex items-center gap-4 py-4 cursor-pointer" v-loading.fullscreen.lock="logoutLoadingFlag"
          @click="logout">
          <img src="./assets/images/NewUI/icon_20_logout.svg" />
          {{ $t('login.logOut') }}
        </div>
      </div>

      <!-- 移动端登录后 -->
      <div v-show="!isPc" class="w-full flex justify-between py-2 z-[999]">
        <div class="flex items-center gap-2 text-white text-[3rem]" @click="assistantClick" @click.stop>
          <!-- <img src="./assets/images/Assets/icon_20_menu.svg" class="w-10" @click="Eventbus.emit('drawer')" /> -->
          <img src="./assets/images/NewUI/logo-new.png" class="w-[5rem] ml-4" />
          AlterEgo
          <img src="./assets/images/NewUI/icon_8_upwardsA.png" class="w-5" />
        </div>
        <div class="flex items-center gap-6 text-[1.9rem]">
          <!-- <div class="flex items-center text-white" @click="Eventbus.emit('drawer')">
            {{ $t('home.list') }}
            <img src="./assets/images/Assets/icon_8_aownwards@2x.png" class="ml-2 w-5" />
          </div> -->
          <!-- <img src="./assets/images/Assets/Icon_new.svg" class="w-16" @click="newClick" /> -->
          <img src="./assets/images/Home/icon_32_twitter.svg" class="w-14" @click="" />
          <img src="./assets/images/Home/icon_32_tgchannel.svg" class="w-14" @click="" />
          <img src="./assets/images/Home/icon_32_tggroup.svg" class="w-14" @click="" />
          <img ref="mobileTriggerRef" src="./assets/images/NewUI/icon_24_avatarA.png" class="w-14 mr-6"
            @click="phoneLoginClick" />
        </div>

        <div v-show="isFlagA" ref="mobilePopupRef"
          class="absolute w-[20rem] top-24 right-8 text-[2.1rem] py-4 px-6 backdrop-blur-lg bg-white/20 text-[var(--color-white)] rounded-xl z-20">
          <div class="flex items-center gap-4 py-4">
            <img src="./assets/images/NewUI/icon_20_point.svg" />
            {{ $t('login.points') }}: <span class="text-[#19DAFE]">{{ parseInt(coin) }}</span>
          </div>
          <!-- <div class="flex items-center gap-4 py-4 cursor-pointer" @click="rechargeClick">
            <img src="./assets/images/Login/icon_20_recharge.svg" />
            {{ $t('login.recharge') }}
          </div> -->
          <div class="flex items-center gap-4 py-4 cursor-pointer" @click="inviteClick">
            <img src="./assets/images/NewUI/icon_20_invite.svg" />
            {{ $t('login.invite') }}
          </div>
          <div class="flex items-center gap-4 py-2 cursor-pointer">
            <el-select v-model="currentLanguage" class="language-select" @change="LanguageClick">
              <template #prefix>
                <span> <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g id="Icon/16/CH">
                      <g id="icon_16_CH">
                        <path id="Vector"
                          d="M12.0447 6.87465L12.0058 6.79688H10.5669L7.61133 15.0024H9.24466L10.0224 12.8247H12.5891L13.3669 15.0024H15.0002L12.0447 6.87465ZM11.9669 11.1524H10.6058L11.2669 9.28576L11.9669 11.1524Z"
                          fill="#19DAFE" />
                        <path id="Vector_2"
                          d="M7.72778 11.3444L8.31111 9.78889L8.23333 9.75C7.72778 9.4 7.22222 9.01111 6.79444 8.58333C7.84444 7.26111 8.62222 5.78333 9.12778 4.11111H10.45V2.43889H6.44444V1H4.92778V2.43889H1V4.11111H7.49444C7.06667 5.31667 6.48333 6.40556 5.70556 7.37778C5.23889 6.75556 4.81111 6.09444 4.46111 5.39444L4.42222 5.35556H2.75L2.82778 5.51111C3.29444 6.63889 3.91667 7.65 4.65556 8.58333C3.64444 9.55556 2.51667 10.2556 1.27222 10.6833L1.15556 10.7222L1.54444 12.3167L1.66111 12.2778C3.17778 11.7722 4.53889 10.9167 5.70556 9.75C6.28889 10.3333 6.95 10.8389 7.65 11.2667L7.72778 11.3444Z"
                          fill="white" />
                      </g>
                    </g>
                  </svg>


                </span>
              </template>
              <el-option v-for="item in languageOptions" :key="item.id" :label="item.value" :value="item.id">
              </el-option>
            </el-select>
          </div>
          <!-- <div class="flex items-center gap-4 py-4 cursor-pointer" @click="guideClick">
            <img src="./assets/images/Login/icon_20_help.svg" />
            {{ $t('login.guide') }}
          </div> -->
          <div class="flex items-center gap-4 py-4 cursor-pointer" v-loading.fullscreen.lock="logoutLoadingFlag"
            @click="logout">
            <img src="./assets/images/NewUI/icon_20_logout.svg" />
            {{ $t('login.logOut') }}
          </div>
        </div>
      </div>
      <Home :isPc="isPc" :isRetract="isRetract" :isAssistant="isAssistant" />
    </div>

    <!-- 新手引导 -->
    <el-dialog v-model="isGuide" destroy-on-close align-center :class="isPc ? 'guide-dialog' : 'mobile-guide-dialog'"
      :fullscreen="false">
      <Guide class="m-auto pb-20" :isPc="isPc" />
    </el-dialog>

    <!-- 充值 -->
    <el-dialog v-if="isPc" v-model="isRecharge" destroy-on-close align-center class="isRecharge-dialog"
      :fullscreen="false">
      <Recharge :isPc="true" />
    </el-dialog>
    <el-drawer v-if="!isPc" v-model="isRecharge" direction="btt" append-to="#app" class="isRecharge-drawer">
      <Recharge :isPc="false" />
    </el-drawer>

    <!-- 邀请 -->
    <el-dialog v-if="isPc" v-model="isInvite" destroy-on-close align-center class="invite-dialog" :fullscreen="false">
      <Invite :isPc="true" />
    </el-dialog>
    <el-drawer v-if="!isPc" v-model="isInvite" direction="btt" append-to="#app" class="invite-drawer">
      <Invite :isPc="false" />
    </el-drawer>
  </div>

</template>

<script setup lang="ts">
import { onMounted, computed, ref, watch } from "vue";
import { indexAPI, loginAPI } from "@/common/Api";
import Eventbus from "./common/Ts/Eventbus";
import Login from "@/views/Login.vue";
import Home from "@/components/Home.vue";
import Guide from "@/components/Guide.vue";
import Recharge from "@/components/Recharge.vue";
import Invite from "@/components/Invite.vue";
import router from "@/router";
import { useLocale } from "@/common/Ts/use-locale.ts";
import { useI18n } from 'vue-i18n';
import { Locale } from "@/i18n";
const { setLocale } = useLocale();
const { t } = useI18n();

const coin = ref(localStorage.getItem("userData")?.coin || 0);
const loginFlag = ref(true);
const isPc = ref(false);
const isRetract = ref(true);
const userName = ref(localStorage.getItem("userName") || '');
const currentLanguage = ref(localStorage.getItem("locale") ? (localStorage.getItem("locale") == "en" ? 1 : 2) : 1); // 默认英文
const languageOptions = computed(() => [
  {
    id: 1,
    value: t('login.English')
  },
  {
    id: 2,
    value: t('login.Chinese')
  },
])
const isRecharge = ref(false);
const isInvite = ref(false);

// 充值
const rechargeClick = () => {
  isRecharge.value = true
}
// 打开充值弹窗
Eventbus.on('recharge-Modal', () => {
  rechargeClick()
})

// 邀请
const inviteClick = () => {
  isInvite.value = true
}

// 语言切换
let langArray = ["en", "zh"];
const LanguageClick = (e) => {
  currentLanguage.value = e;
  setLocale(langArray[currentLanguage.value - 1] as Locale);
  Eventbus.emit('setLocale', langArray[currentLanguage.value - 1])
  // Eventbus.emit("changeLanguage", langArray[currentLanguage.value - 1]);
}

const handleResize = () => {
  if (window.innerWidth < 1235) {
    isRetract.value = false
  } else {
    isRetract.value = true
  }
  if (window.innerWidth > 1050) {
    isPc.value = true;
  } else {
    isPc.value = false;
  }
};

Eventbus.on('guide', () => {
  isGuide.value = true
  setTimeout(() => {
    Eventbus.emit('slideTo')
    Eventbus.emit('guide-modal')
  }, 50);
})

Eventbus.on("loginSuccess", async () => {
  coin.value = JSON.parse(localStorage.getItem("userData")!)?.coin || 0;
  loginFlag.value = false;
  // isGuide.value = true
});

const isFlag = ref(false);
const triggerRef = ref(null);
const popupRef = ref(null);
const loginClick = () => {
  isFlag.value = !isFlag.value
}
const isAssistant = ref(false);
// 展开助理列表
const assistantClick = () => {
  isAssistant.value = !isAssistant.value
}

Eventbus.on("isAssistant", async () => {
  isAssistant.value = false;
});

const isFlagA = ref(false);
const mobilePopupRef = ref(null);
const mobileTriggerRef = ref(null);
const phoneLoginClick = () => {
  isFlagA.value = !isFlagA.value
}

// 监听点击外部事件
const handleClickOutside = (e) => {
  const trigger = triggerRef.value;
  const popup = popupRef.value;
  const triggerA = mobileTriggerRef.value;
  const popupA = mobilePopupRef.value;

  if (
    trigger && !trigger.contains(e.target) &&
    popup && !popup.contains(e.target)
  ) {
    isFlag.value = false;
  }

  if (
    triggerA && !triggerA.contains(e.target) &&
    popupA && !popupA.contains(e.target)
  ) {
    isFlagA.value = false;
  }
};

// 新手引导
const isGuide = ref(false);
const guideClick = () => {
  isGuide.value = true
}

// 登出
const logoutLoadingFlag = ref(false);
const logout = () => {
  logoutLoadingFlag.value = true;
  router.push("/");
  localStorage.clear();
  setTimeout(() => {
    logoutLoadingFlag.value = false;
    window.location.reload();
  }, 1200);
}

const openUrl = (url) => {
  window.open(url)
}

const newClick = () => {
  Eventbus.emit('new')
}

function sendPV(pageName, pageCategory) {
  if (typeof aplus_queue !== "undefined") {
    aplus_queue.push({
      action: "aplus.sendPV",
      arguments: [
        { is_auto: false }, // 关闭自动 PV
        { pageName, pageCategory }, // 自定义页面名称和分类
      ],
    });
    console.log(`PV sent for page: ${pageName}`);
  } else {
    console.error("APlus SDK not initialized.");
  }
}

Eventbus.on('userName', (data) => {
  userName.value = data
})
// 我的信息接口
const getUserInfo = async () => {
  let res = await loginAPI.getUserInfo({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id, //用户id
  });
  if (res.code === 200) {
    localStorage.setItem("userData", JSON.stringify(res.data));
    coin.value = res.data.coin
  }
}

Eventbus.on('updateUser', () => {
  getUserInfo()
})

onMounted(async () => {
  sendPV("/index", "index-page-category");
  handleResize();
  window.addEventListener("resize", handleResize);
  if (localStorage.getItem("userInfo")) {
    loginFlag.value = false;
    getUserInfo();
  } else {
    loginFlag.value = true;
  }
  document.addEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.app-bg {
  background: url('./assets/images/NewUI/bg@2x.png') no-repeat;
  background-size: cover;
  background-position: center;
}

.app-bg-m {
  background: url('./assets/images/NewUI/bg@2x-m.png') no-repeat;
  background-size: cover;
  background-position: center;
}

.open {
  position: absolute !important;
  z-index: 9999 !important;
}
</style>
