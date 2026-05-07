<template>
  <div>
    <div class="w-full flex justify-center text-white text-[2.9rem] mobile:text-[2.5rem]">
      {{ $t('recharge.order_recharge') }}
    </div>
    <div class="w-full text-white text-[2.2rem] mobile:text-[1.9rem] pc:px-4 mt-14 mobile:mt-10">
      <!-- <div class="flex justify-between">
        <div>充值帐号 :</div>
        <div>{{ userName }}</div>
      </div> -->
      <div class="flex justify-between mt-8 mobile:mt-4">
        <div> {{ $t('recharge.Order_Numbe') }} :</div>
        <div>{{ rechargeData?.orderid }}</div>
      </div>
      <div class="flex justify-between mt-8 mobile:mt-4">
        <div>{{ $t('recharge.Account') }} :</div>
        <div>{{ countdownTime }}</div>
      </div>
      <div class="flex justify-between mt-8 mobile:mt-4">
        <div>{{ $t('recharge.Points') }} :</div>
        <div>+ 900 ( ≈ 30 days )</div>
      </div>
      <div class="flex justify-between mt-8 mobile:mt-4">
        <div>{{ $t('recharge.Network') }} :</div>
        <div>TRC20</div>
      </div>
      <div class="flex justify-between items-center mt-6">
        <div>{{ $t('recharge.Amount') }} :</div>
        <div class="text-[5rem] mobile:text-[3.3rem] text-[#4C9BEA]">${{ rechargeData?.value_sub }}</div>
      </div>
      <div class="h-[1px] bg-[#303336] mt-10 mobile:mt-4"></div>
      <div class="flex justify-between mt-10 mobile:mt-6">
        {{ $t('recharge.Address') }} :
        <div v-if="!isPc" class="flex gap-2" @click="copy">{{ $t('recharge.copy') }}<img
            src="../assets/images/Assets/icon_14_copy.svg" class="cursor-pointer" />
        </div>
      </div>
      <div class="flex gap-2 mt-2">{{ rechargeData?.address }}<img v-if="isPc"
          src="../assets/images/Assets/icon_14_copy.svg" class="cursor-pointer" @click="copy(rechargeData?.address)" />
      </div>
      <div class="w-full flex justify-center mt-6">
        <div v-if="isPc" class="w-[30rem] h-[30rem]">
          <img :src="rechargeData?.twoCode" class="rounded-[2rem]" />
        </div>
        <div v-if="!isPc" class="w-[25rem] h-[25rem]">
          <img :src="rechargeData?.twoCode" class="rounded-[2rem]" />
        </div>
      </div>
      <div class="mt-6">
        <div class="flex opacity-50">
          <div :class="currentLang === 'en' ? 'w-[6rem]' : ''">{{ $t('recharge.note') }}</div>
          <div class="flex">
            {{ $t('recharge.note_A') }}
          </div>
        </div>
        <div
          :class="currentLang === 'en' ? 'flex opacity-50 pc:ml-[5.3rem] mobile:ml-[4.7rem]' : 'flex opacity-50 pc:ml-[2.8rem] mobile:ml-[2.3rem] mt-1'">
          {{ $t('recharge.note_B') }}
        </div>
      </div>

    </div>

  </div>


</template>

<script setup lang="ts">
// @ts-nocheck
import { ref, onMounted, onUnmounted } from 'vue'
import { homeAPI } from "@/common/Api/index";
import Eventbus from '@/common/Ts/Eventbus';
import iconSuccess from "@/components/success-icon.vue";
import iconError from "@/components/error-icon.vue";
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n();

const props = defineProps({
  isPc: {
    type: Boolean,
    default: false,
  },
});

const countdownTime = ref('00:00:00')
const userName = ref(localStorage.getItem("userNameAll") || '')
const rechargeData = ref({});

const createOrder = async () => {
  let res = await homeAPI.createOrder({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id,
    amount: 30,
  });
  if (res.code === 200) {
    rechargeData.value = res.data
    startCountdown(rechargeData.value?.outtimeval)
  } else {
    rechargeData.value = {}
  }
}

const copy = (text: string): boolean => {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const result = document.execCommand("copy");
  document.body.removeChild(textarea);
  ElMessage({
    customClass: "custom-success-message",
    message: t('home.Copy_success'),
    icon: iconSuccess,
    type: "success",
    showClose: true,
  });
  return result;
};

function startCountdown(utcTimeStr: string) {
  const targetDate = new Date(utcTimeStr)
  const timer = setInterval(() => {
    const now = new Date()
    const diff = targetDate.getTime() - now.getTime()

    if (diff <= 0) {
      countdownTime.value = '00:00:00'
      clearInterval(timer)
      return
    }

    const hours = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, '0')
    const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0')
    const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, '0')

    countdownTime.value = `${hours}:${minutes}:${seconds}`
  }, 1000)

  onUnmounted(() => {
    clearInterval(timer)
  })

}

const currentLang = ref(localStorage.getItem("locale") || 'en');
Eventbus.on('setLocale', (data) => {
  currentLang.value = data
})

onMounted(() => {
  createOrder()
});



</script>

<style lang="less" scoped></style>
