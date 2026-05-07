<template>
  <div>
    <div class="w-full flex justify-center text-white text-[2.9rem] mobile:text-[2.5rem]">
      {{ $t('invite.invite_title') }}
    </div>
    <div class="w-full text-white text-[2.2rem] mobile:text-[1.9rem] pc:px-8 mt-14">
      <div class="flex">
        <div v-for="(item, index) in tabList" class="flex-1 flex justify-center py-4"
          :class="currentIndex === index ? 'tab-sel' : 'tab'" @click="tabClick(index)">
          <div>
            {{ $t(`${item.title}`) }}
          </div>
        </div>
      </div>

      <div v-show="currentIndex === 0">
        <div class="mt-14">
          {{ $t('invite.invite_contentA') }}
        </div>
        <div class="mt-2">
          {{ $t('invite.invite_contentB') }}
        </div>
        <!-- <div class="mt-2">
          {{ $t('invite.invite_contentC') }}
        </div> -->
        <div class="mt-2">
          {{ $t('invite.invite_contentD') }}
        </div>
        <div class="h-[1px] bg-[#303336] mt-10"></div>
        <div class="mt-6">{{ $t('invite.invite_address') }}</div>
        <div class="mt-2">{{ inviteAddress }}</div>
        <div
          class="w-[80%] flex justify-center text-[2.5rem] text-[#020C16] py-6 rounded-[3rem] m-auto mt-20 cursor-pointer"
          style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)" @click="copy(inviteAddress)">
          {{ $t('invite.invite_copy') }}
        </div>
      </div>

      <div v-show="currentIndex === 1" class="mt-10">
        <div class="border border-[#303336]">
          <div class="h-[6rem] flex items-center justify-between px-6 border-b border-[#303336]"
            style="color: rgba(255, 255, 255, 0.5);">
            <div class="w-[14rem]">{{ $t('invite.invite_date') }}</div>
            <div class="flex-1 text-center">{{ $t('invite.invite_type') }}</div>
            <div class="flex-1 text-right">{{ $t('invite.invite_points') }}</div>
          </div>


          <div class="h-[31.2rem] px-6 overflow-y-scroll">
            <div v-for="(item, index) in inviteList" class="flex justify-between py-4">
              <div class="w-[14rem]">{{ item.created_at?.split(' ')[0] }}</div>
              <div class="flex-1 text-center">{{ item.sub_type === 1 ? $t('invite.sub_Recharge') : $t('invite.invite')
                }}</div>
              <div class="flex-1 text-right">{{ parseInt(item.amount) }}</div>
            </div>
          </div>


        </div>
      </div>


    </div>

  </div>


</template>

<script setup lang="ts">
// @ts-nocheck
import { ref, computed, onMounted } from 'vue'
import Eventbus from '@/common/Ts/Eventbus';
import iconSuccess from "@/components/success-icon.vue";
import iconError from "@/components/error-icon.vue";
import { homeAPI } from "@/common/Api";
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n();

const props = defineProps({
  isPc: {
    type: Boolean,
    default: false,
  },
});

const inviteAddress = ref(JSON.parse(localStorage.getItem("userData")!)?.invite_url || '')
const tabList = computed(() => [
  {
    id: 1,
    title: 'invite.invite_friends'
  },
  {
    id: 2,
    title: 'invite.invite_history'
  }
])
const currentIndex = ref(0);
const inviteList = ref([]); // 邀请列表数据


const tabClick = (index) => {
  currentIndex.value = index
}

// 邀请列表
const getInvitationRecords = async () => {
  let res = await homeAPI.getInvitationRecords({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id, //用户id
  })
  if (res.code === 200) {
    inviteList.value = res.data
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

onMounted(async () => {
  getInvitationRecords()
})
</script>

<style lang="less" scoped>
.tab-sel {
  color: #020C16;
  background: linear-gradient(90deg, #26E5FF 0%, #F1FFFF 100%)
}

.tab {
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: rgba(255, 255, 255, 0.5);
}
</style>
