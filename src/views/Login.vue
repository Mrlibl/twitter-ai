<template>
  <div class="w-full flex items-center flex-col pc:px-60">

    <!-- <div v-if="!isPc" class="-mt-10">
      <img src="../assets/images/Login/bg-border-m.png" />
    </div> -->


    <div :class="isPc ? 'login-bg pc:-mt-[40rem] -mt-[12rem]' : 'relative'">
      <img v-if="!isPc" src="../assets/images/NewUI/bg-border-m.png" />
      <div class="mobile:absolute top-0 w-full">
        <!-- <div v-show="step === 1" class="w-[88%] m-auto pc:mt-28 mt-10">
          <div class="text-center text-[3.75rem] mobile:text-[2.5rem] text-white">
            {{ $t('login.title') }}
          </div>
          <div class="pc:px-20 px-4 text-center text-[2.1rem] mobile:text-[1.7rem] text-white opacity-50 pc:mt-8 mt-4">
            {{ $t('login.content') }}
          </div>
          <div class="flex justify-center gap-16 pc:mt-24 mt-6">
            <div class="text-white text-[2.5rem] mobile:text-[1.8rem] pc:px-20 px-10 py-6 rounded-[3rem] cursor-pointer"
              style="border: 1px solid rgba(255,255,255,0.3);" @click="openURL('/terms')">{{ $t('login.Terms') }}
            </div>
            <div class="text-white text-[2.5rem] mobile:text-[1.8rem] pc:px-20 px-10 py-6 rounded-[3rem] cursor-pointer"
              style="border: 1px solid rgba(255,255,255,0.3);" @click="openURL('/terms')">{{ $t('login.Privacy') }}
            </div>
          </div>
          <div class="h-[1px] pc:mt-24 mt-10" style="background: rgba(255, 255, 255, 0.2);"></div>
          <div class="pc:px-[13rem] text-[1.8rem] px-8 text-white opacity-70 text-center pc:mt-16 mt-10">
            {{ $t('login.contentA') }}
          </div>
          <div
            class="w-[31rem] mobile:w-[22rem] text-[3.15rem] mobile:text-[2.3rem] bg-[#4C9BEA] text-center text-white py-6 rounded-[4rem] m-auto cursor-pointer pc:mt-20 mt-12"
            @click="enterClick">
            {{ $t('login.agree') }}
          </div>
        </div> -->


        <div v-show="step === 2" class="w-[88%] m-auto pc:mt-28 mt-14">
          <div class="text-center text-[3.75rem] mobile:text-[2.5rem] text-white">
            {{ $t('login.titleA') }}
          </div>
          <div class="w-full flex justify-center items-center pc:mt-32 mt-24">
            <div>
              <img src="../assets/images/Login/left.svg" class="mobile:w-20" />
            </div>
            <div class="pc:w-[28rem] w-[25rem] text-white text-[2.8rem] mobile:text-[2.3rem] text-center">
              {{ $t('login.select_login') }}
            </div>
            <div>
              <img src="../assets/images/Login/right.svg" class="mobile:w-20" />
            </div>
          </div>

          <div class="px-[13rem] mobile:text-[1.9rem] text-[2.3rem] text-white opacity-50 text-center mt-4">
            {{ $t('login.wallet') }}
          </div>
          <div @click="loginWallet"
            class="flex justify-center gap-2 pc:w-[31rem] w-[26rem] text-[3.15rem] mobile:text-[2.5rem] text-center text-[#020C16] py-6 rounded-[4rem] m-auto cursor-pointer mt-20"
            style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);">
            <img src="../assets/images/Login/icon_32_wallet.svg" />
            {{ $t('login.wallet_login') }}
          </div>
          <div
            class="flex items-center justify-center gap-2 text-white text-center text-[2.3rem] mobile:text-[1.9rem] opacity-50 mt-14">
            <img src="../assets/images/Login/email.png" class="pc:w-16 w-12" />
            <a style="text-decoration: underline; cursor: pointer;" @click="step = 3">{{
              $t('login.email_login') }}</a>
          </div>
        </div>


        <div v-show="step === 3" class="pc:w-[52%] w-[74%] m-auto text-center pc:mt-28 mt-14">
          <div class="w-full mt-10 mb-5 pc:mb-10 overflow-hidden">
            <div class="text-center text-[3.75rem] mobile:text-[2.5rem] text-white">
              AlterEgo
            </div>
            <div class="flex items-center gap-3 overflow-hidden pc:mt-28 mt-14">
              <input style="outline: none !important" type="text" v-model="email" :placeholder="$t('login.email')"
                class="w-full bg-transparent outline-none px-4 py-6 text-[2.3rem] pc:py-6 placeholder:text-[var(--color-999999)] text-[var(--color-white)] transition-all duration-500 border-b border-[rgba(255,255,255,0.3)] focus:border-[#26E5FF]" />
            </div>

            <div class="w-full relative mt-10">
              <input style="outline: none !important" type="text" v-model="code" maxlength="6" @input="validateInputA"
                :placeholder="$t('login.code')"
                class="rounded-xl flex-1 w-full bg-transparent placeholder:text-[var(--color-999999)] text-[var(--color-white)] px-4 py-6 pc:py-6 text-[2.3rem] transition-all duration-500 border-b border-[rgba(255,255,255,0.3)] focus:border-[#26E5FF]" />
              <div
                class="text-[var(--color-333333)] text-[2.3rem] cursor-pointer absolute top-0 bottom-0 right-0 my-auto flex flex-col items-center justify-center transition-all duration-500"
                :style="{
                  color: email ? '#26E5FF' : 'rgba(255,255,255,0.3)',
                }" @click="handleGetCode">
                <div class="mr-4">
                  <template v-if="isLoading">
                    {{ $t('login.Sending') }}
                  </template>
                  <template v-else>
                    {{ codeText }}
                  </template>
                </div>
              </div>
            </div>
          </div>
          <el-button @click="login" :loading="loading" :disabled="!code || !email || !agree" :style="{
            background: !code || !email || !agree ? 'rgba(255,255,255,0.1)' : '#26E5FF',
            color: !code || !email || !agree ? 'rgba(255,255,255,0.3)' : '#020C16',
            transition: 'opacity 0.5s ease-in-out',
          }"
            class="pc:w-[30rem] w-[25rem] !py-[4.125rem] mobile:!py-[2.875rem] !rounded-[4rem] !px-24 !border-none !text-center font-PF-m !text-[3.1rem] mobile:!text-[2.5rem] login-btn box-content pc:mt-[6rem] mt-20">{{
              $t('login.confirm') }}</el-button>
        </div>
      </div>
      <!-- <div v-show="step === 1" class="w-[88%] m-auto mt-28">
        <div class="text-center text-[3.75rem] text-white">
          AlterEgo安全守护与承诺
        </div>
        <div class="px-20 text-center text-white opacity-50 mt-8">
          在 AlterEgo 宇宙中，您的隐私与安全至上。我们坚持透明授权，确保您的数字足迹无忧。
        </div>
        <div class="flex justify-center gap-16 mt-24">
          <div class="text-[2.5rem] px-20 py-6 rounded-[3rem] cursor-pointer"
            style="border: 1px solid rgba(255,255,255,0.3);">查看服务条款
          </div>
          <div class="text-[2.5rem] px-20 py-6 rounded-[3rem] cursor-pointer"
            style="border: 1px solid rgba(255,255,255,0.3);">查看隐私协议
          </div>
        </div>
        <div class="h-[1px] mt-24" style="background: rgba(255, 255, 255, 0.2);"></div>
        <div class="px-[13rem] text-white opacity-70 text-center mt-20">
          AlterEgo仅在您明确授权后访问社交数据，用于优化体验，未经同意绝不共享同意服务条款与隐私政策进入官网，开启您的星际探索。
        </div>
        <div
          class="w-[31rem] text-[3.15rem] bg-[#4C9BEA] text-center text-white py-6 rounded-[4rem] m-auto cursor-pointer mt-20"
          @click="step = 2">
          同意并进入
        </div>
      </div> -->


    </div>


  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { loginAPI, homeAPI } from "@/common/Api/index";
import iconSuccess from "@/components/success-icon.vue";
import iconError from "@/components/error-icon.vue";
import { useI18n } from "vue-i18n";
import Eventbus from "@/common/Ts/Eventbus";
import { onMounted } from "vue";
const { t } = useI18n();

import { connectWallet } from "@/common/Ts/wallet-connect";

const props = defineProps({
  isPc: {
    type: Boolean,
    default: false,
  },
});

const step = ref(2);
const openURL = (url: string) => {
  window.open(url, "_blank");
};

const email = ref("");
const handleGetCode = async () => {
  if (email.value && !isGettingCode.value) {
    // 调用接口获取验证码
    await getCodeF();
  } else {
    // ElMessage({
    //   customClass: "custom-error-message",
    //   message: t("login.Enter_the_email_address"),
    //   icon: iconError,
    //   type: "error",
    //   showClose: true,
    // });
  }
};

const countdown = ref(60);
const timer = ref(null);
const isGettingCode = ref(false);
const codeTextValue = ref("");
const codeText = computed({
  get() {
    return codeTextValue.value || t("login.send");
  },
  set(newValue) {
    codeTextValue.value = newValue;
  },
});
const code = ref();
const invite_code = ref(
  new URLSearchParams(window.location.search).get("code") || "default"
);

const isLoading = ref(false);
const getCodeF = async () => {
  if (isLoading.value) return
  isLoading.value = true
  isGettingCode.value = true;
  let res = await loginAPI.getCode({
    email: email.value,
    type: 0,
  });
  if (res.code == 200) {
    isLoading.value = false
    ElMessage({
      customClass: "customA-success-message",
      message: t("login.The_Verification_code_has_been_sent"),
      icon: iconSuccess,
      type: "success",
      showClose: true,
    });
    codeTextValue.value = `${countdown.value}${t("login.S")}`;
    timer.value = setInterval(() => {
      countdown.value--;
      codeTextValue.value = `${countdown.value}${t("login.S")}`;
      if (countdown.value === 0) {
        clearInterval(timer.value);
        codeTextValue.value = t("login.send");
        countdown.value = 60;
        isGettingCode.value = false;
      }
    }, 1000);
  } else if (res.code == 202) {
    isGettingCode.value = false;
    ElMessage({
      customClass: "customA-error-message",
      message: t("login.Please_input_a_valid_Email"),
      icon: iconError,
      type: "error",
      showClose: true,
    });
  } else {
    isGettingCode.value = false;
    ElMessage({
      customClass: "customA-error-message",
      message: res.msg,
      icon: iconError,
      type: "error",
      showClose: true,
    });
  }
};
const loading = ref(false);
const login = async () => {
  loading.value = true;
  let res = await loginAPI.getEmailLogin({
    email: email.value,
    code: code.value,
    check: 1,
    invite_code: invite_code.value,
    platform: 2,
  });
  if (res.code == 200) {
    getUserInfo(res.data);
    getUserTemplateList(res.data);
    localStorage.setItem("userInfo", JSON.stringify(res.data));
    localStorage.setItem("userName", email.value.split('@')[0]);
    localStorage.setItem("userNameAll", email.value);

    // Eventbus.emit("loginSuccess");
    Eventbus.emit("userName", email.value.split('@')[0]);
    // localStorage.setItem("platform", "2");
  } else if (res.code === 1001) {
    // ElMessage({
    //   customClass: "custom-error-message",
    //   message: t("home.tg_verify"),
    //   icon: iconError,
    //   type: "error",
    //   showClose: true,
    // });
  } else if (res.code === 1002) {
    ElMessage({
      customClass: "customA-error-message",
      message: t("login.Email_code"),
      icon: iconError,
      type: "error",
      showClose: true,
    });
  } else if (res.code === 1003) {
    ElMessage({
      customClass: "customA-error-message",
      message: t("login.Again_code"),
      icon: iconError,
      type: "error",
      showClose: true,
    });
  } else if (res.code === 1004) {
    ElMessage({
      customClass: "customA-error-message",
      message: t("login.Code_expired"),
      icon: iconError,
      type: "error",
      showClose: true,
    });
  } else if (res.code === 1005) {
    ElMessage({
      customClass: "customA-error-message",
      message: t("login.Code_error"),
      icon: iconError,
      type: "error",
      showClose: true,
    });
  } else if (res.code === 1006) {
    ElMessage({
      customClass: "customA-error-message",
      message: t("login.Email_is_already_in_use"),
      icon: iconError,
      type: "error",
      showClose: true,
    });
  } else if (res.code === 201) {
    ElMessage({
      customClass: "customA-error-message",
      message: t("home.Accound_logOff"),
      icon: iconError,
      type: "error",
      showClose: true,
    });
  } else {
    ElMessage({
      customClass: "customA-error-message",
      message: res.msg,
      icon: iconError,
      type: "error",
      showClose: true,
    });
  }
  loading.value = false;
};

//钱包登录
const loginWallet = async () => {

  connectWallet();
};


// 登录后接口
const getUserInfo = async (data) => {
  let res = await loginAPI.getUserInfo({
    member_id: data.id
  });
  if (res.code === 200) {
    localStorage.setItem("userData", JSON.stringify(res.data));
    Eventbus.emit("loginSuccess");
    console.log(data, 'kkkkkkk')
  }
}

// 模仿模版列表接口
const getUserTemplateList = async (data) => {
  let res = await homeAPI.getUserTemplateList({
    member_id: data.id, //用户id
  });
  if (res.code === 200) {
    localStorage.setItem("templateList", JSON.stringify(res.data));
  }
}

const memberId = ref();
const googleCode = ref();
const googleLoginErrorFlag = ref(false);
const validateInput = (event) => {
  googleCode.value = event.target.value.replace(/\D/g, ""); // 只保留数字
};
const validateInputA = (event) => {
  code.value = event.target.value.replace(/\D/g, ""); // 只保留数字
};
const agree = ref(true);
onMounted(() => {
  // localStorage.setItem("locale", "zh");
});
</script>

<style scoped>
:deep(.open) {
  position: absolute !important;
  z-index: 9999 !important;
}

.login-bg {
  background: url('../assets/images/NewUI/login_bg.png');
  background-size: cover;
  background-position: center;
  width: 745px;
  height: 370px;
}

.login-bg-m {
  background: url('../assets/images/NewUI/bg-border-m.png');
  background-size: cover;
  background-position: center;
  width: 100%;
}
</style>
