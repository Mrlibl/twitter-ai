<template>
  <div class="w-full flex justify-center" :style="{ minHeight: isPc ? '800px' : '' }">
    <div v-if="isPc" class="w-full flex justify-center mt-[16rem]">
      <div class="w-full flex m-auto fixed">
        <div class="w-[145rem]">
          <img src="../assets/images/NewUI/AE_logo.png" class="m-auto" alt=""
            style="max-width: 130%; margin-top: -13rem; margin-left: -12rem;" />
        </div>

        <div class="w-full">
          <div class="right-bg">
            <div class="w-full">
              <div class="flex items-start gap-8 mx-14 py-20 " style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-7"></div>
                </div>
                <div v-if="aiStep === 1" class="text-[3.75rem] text-white">{{
                  $t('assistant.create_assistant') }}</div>
                <div v-if="aiStep === 2" class="text-[3.75rem] text-white">{{ $t('assistant.title_C') }}</div>
                <div v-if="aiStep === 3" class="text-[3.75rem] text-white">{{ $t('assistant.title') }}</div>
                <div v-if="aiStep === 4" class="text-[3.75rem] text-white">{{ $t('assistant.title_A') }}</div>
                <div v-if="aiStep === 5" class="text-[3.75rem] text-white">{{ $t('assistant.title_B') }}</div>
              </div>
            </div>

            <div class="w-full flex justify-center">
              <div v-if="aiStep === 1" class="mt-[20rem]">
                <div class="text-white text-[2.7rem] text-center opacity-70">{{ $t('assistant.bind_X') }}</div>
                <div class="mt-20 text-center">
                  <a href="https://twitter.com/i/oauth2/authorize?response_type=code&client_id=dnpBd3NJTUhZcFV4RzJ0Y0k5RGw6MTpjaQ&redirect_uri=https://app.alteredego.io&scope=tweet.read%20offline.access%20tweet.write%20tweet.moderate.write%20users.read%20follows.read%20follows.write%20like.write&state=profile&code_challenge=challenge&code_challenge_method=plain"
                    class="px-[12rem] text-[#020C16] text-[3.1rem] rounded-[4rem] py-10 text-center cursor-pointer"
                    style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)">{{
                      $t('assistant.Authorize') }}</a>
                </div>
              </div>

              <div v-if="aiStep === 2" class="w-full">
                <div class="flex justify-center mt-40">
                  <img src="../assets/images/Home/motion_00000_iSpt.png" />
                </div>
                <div class="text-[#19DAFE] text-[2.8rem] text-center cursor-pointer">
                  {{ $t('assistant.Generating') }}
                </div>
              </div>

              <div v-if="aiStep === 4" class="mt-[20rem]">
                <div class="text-white text-[2.7rem] text-center opacity-70">{{ $t('assistant.content_A') }}</div>
                <div class="mt-14 text-center">
                  <a class="px-[12rem] text-[#020C16] text-[3.1rem] rounded-[4rem] py-10 text-center cursor-pointer"
                    style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)" @click="aiStep = 3">{{
                      $t('assistant.button') }}</a>
                </div>


              </div>
            </div>
            <div v-show="aiStep === 3" class="p-14">
              <div class="flex">
                <div class="flex items-center justify-end gap-4 cursor-pointer mt-6" @click="check('1')">
                  <img v-if="isChecked !== '1'" src="../assets/images/Home/icon_16_check_n@2x.png" class="w-10" />
                  <img v-if="isChecked === '1'" src="../assets/images/NewUI/icon_16_check_s@2x.png" class="w-10" />
                  <div class="text-[2.8rem] text-white opacity-70 mt-0.5"> {{ $t('assistant.train') }}</div>
                </div>
              </div>
              <div class="mt-[8rem]">
                <div class="flex items-center gap-4 cursor-pointer" @click="check('2')">
                  <img v-if="isChecked !== '2'" src="../assets/images/Home/icon_16_check_n@2x.png" class="w-10" />
                  <img v-if="isChecked === '2'" src="../assets/images/NewUI/icon_16_check_s@2x.png" class="w-10" />
                  <div class="text-white text-[2.8rem] opacity-70">{{ $t('assistant.train_A') }}
                  </div>
                </div>
                <div class="flex gap-4 mt-4">
                  <div v-for="(item, index) in recommendTwitter"
                    class="text-[2.5rem] text-white px-4 py-2 rounded-xl opacity-70"
                    :style="{ background: currentTwitter == item.name ? '#FCDB8D' : '', color: currentTwitter == item.name ? '#644C15' : '#fff', border: '1px solid rgba(255,255,255,0.3)' }"
                    @click="twitterClick(item, index)">
                    {{ item.name }}
                  </div>
                </div>

              </div>

              <div class="w-full flex items-center gap-2 mt-[8rem]">
                <div class="flex  items-center gap-4 cursor-pointer" @click="check('3')">
                  <img v-if="isChecked !== '3'" src="../assets/images/Home/icon_16_check_n@2x.png" class="w-10" />
                  <img v-if="isChecked === '3'" src="../assets/images/NewUI/icon_16_check_s@2x.png" class="w-10" />
                  <div class="text-white text-[2.8rem] opacity-70">{{ $t('assistant.Imitate') }}
                  </div>
                </div>
                <input
                  class="w-[45rem] mobile:w-[30rem] h-[6rem] mobile:h-[4.5rem] rounded-[0.7rem] px-4 text-[2.5rem] text-white border border-[#343639] placeholder:text-[var(--color-666666)]"
                  style="background: rgba(0,0,0,0.3);" type="text"
                  :placeholder="`${$t('assistant.placeholder_Imitate')}'@elonmusk'`" v-model="mimicId" />
              </div>
              <div class="w-full flex justify-center">
                <div
                  class="flex justify-center gap-2 w-[38rem] text-[#020C16] text-[3.1rem] rounded-[4rem] py-8 text-center cursor-pointer mt-[12rem]"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)" @click="createAI">
                  <img src="../assets/images/NewUI/icon_3.svg" />
                  {{ $t('assistant.Begin') }}
                </div>
              </div>

            </div>

            <div v-if="aiStep === 5" class="w-full">
              <div class="flex justify-center mt-40">
                <img src="../assets/images/Home/motion_00000_iSpt.png" />
              </div>
              <div class="text-[#4C9BEA] text-[2.8rem] text-center cursor-pointer">
                {{ $t('assistant.training') }}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>


    <div v-if="!isPc" class="w-full">
      <div class="w-full m-auto">
        <div class="w-full relative">
          <img src="../assets/images/NewUI/AE_logo.png" class="w-[100%] m-auto" alt="" style="margin-top: -6%;" />
        </div>
        <div class="mx-4 -mt-[10rem]">
          <div class="w-full relative right-bg-m rounded-2xl">
            <div>
              <div class="flex items-start gap-8 mx-8 py-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-5"></div>
                </div>
                <div v-if="aiStep !== 3" class="pc:text-[2.3rem] text-[2rem] text-white">{{
                  $t('assistant.create_assistant') }}
                </div>
                <div v-if="aiStep === 3" class="pc:text-[2.3rem] text-[2rem] text-white">{{ $t('assistant.title') }}
                </div>
              </div>
            </div>

            <div class="w-full flex justify-center">
              <div v-if="aiStep === 1" class="mt-[20%]">
                <div class="text-white text-[2.1rem] text-center opacity-70">{{ $t('assistant.bind_X') }}</div>
                <!-- <div
                  class="w-[23rem] text-white text-[2.5rem] bg-[#4C9BEA] rounded-[4rem] py-6 text-center cursor-pointer mt-10"
                  @click="authorize">
                  授权
                </div> -->
                <div class="mt-14 text-center">
                  <a href="https://twitter.com/i/oauth2/authorize?response_type=code&client_id=dnpBd3NJTUhZcFV4RzJ0Y0k5RGw6MTpjaQ&redirect_uri=https://app.alteredego.io&scope=tweet.read%20offline.access%20tweet.write%20tweet.moderate.write%20users.read%20follows.read%20follows.write%20like.write&state=profile&code_challenge=challenge&code_challenge_method=plain"
                    class="px-[8rem] text-[#020C16] text-[2.5rem] rounded-[4rem] py-6 text-center cursor-pointer "
                    style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)">{{
                      $t('assistant.Authorize') }}</a>
                </div>
              </div>
              <div v-if="aiStep === 2" class="mt-[5%]">
                <div class="flex justify-center">
                  <img src="../assets/images/Home/motion_00000_iSpt.png" />
                </div>
                <div class="w-full text-[#FCDB8D] text-[2.1rem] text-center cursor-pointer">
                  {{ $t('assistant.Generating') }}
                </div>
              </div>
              <div v-if="aiStep === 4" class="mt-[20%]">
                <div class="text-white text-[2.1rem] text-center opacity-70">{{ $t('assistant.content_A') }}</div>
                <div class="mt-14 text-center">
                  <a class="px-[8rem] text-white text-[2.5rem] bg-[#FCDB8D] rounded-[4rem] py-6 text-center cursor-pointer"
                    @click="aiStep = 3">{{
                      $t('assistant.button') }}</a>
                </div>
              </div>
              <div v-show="aiStep === 3" class="p-6">
                <div class="flex items-center  gap-4 cursor-pointer " @click="check('1')">
                  <img v-if="isChecked !== '1'" src="../assets/images/Home/icon_16_check_n@2x.png" class="w-8" />
                  <img v-if="isChecked === '1'" src="../assets/images/NewUI/icon_16_check_s@2x.png" class="w-8" />
                  <div class="text-white text-[1.9rem] opacity-70">{{ $t('assistant.train') }}
                  </div>
                </div>
                <div class="flex items-center gap-4 mt-10" @click="check('2')">
                  <img v-if="isChecked !== '2'" src="../assets/images/Home/icon_16_check_n@2x.png" class="w-8" />
                  <img v-if="isChecked === '2'" src="../assets/images/NewUI/icon_16_check_s@2x.png" class="w-8" />
                  <div class="text-white text-[1.9rem] opacity-70">{{ $t('assistant.train_A') }}
                  </div>
                </div>
                <div class="flex gap-4 mt-4">
                  <div v-for="(item, index) in recommendTwitter"
                    class="text-[1.9rem] text-white px-4 py-2 rounded-xl opacity-70"
                    :style="{ background: currentTwitter == item.name ? '#FCDB8D' : '', color: currentTwitter == item.name ? '#644C15' : '', border: '1px solid rgba(255,255,255,0.3)' }"
                    @click="twitterClick(item, index)">
                    {{ item.name }}
                  </div>
                </div>

                <div class="w-full flex items-center gap-2 mt-12">
                  <div @click="check('3')" class="flex items-center gap-2">
                    <img v-if="isChecked !== '3'" src="../assets/images/Home/icon_16_check_n@2x.png" class="w-8" />
                    <img v-if="isChecked === '3'" src="../assets/images/NewUI/icon_16_check_s@2x.png" class="w-8" />
                    <div class="text-white text-[1.9rem] opacity-70">{{ $t('assistant.Imitate') }}
                    </div>
                  </div>
                  <input
                    class="w-[22rem] h-[4.5rem] rounded-[0.7rem] px-4 text-[1.9rem] text-white border border-[#343639] placeholder:text-[var(--color-666666)]"
                    style="background: rgba(0,0,0,0.3);" type="text"
                    :placeholder="`${$t('assistant.placeholder_Imitate')}'@elonmusk'`" v-model="mimicId" />
                </div>
                <div class="w-full flex justify-center">
                  <div
                    class="flex justify-center gap-2 w-[30rem] text-[#644C15] text-[2.1rem] bg-[#FCDB8D] rounded-[4rem] py-6 text-center cursor-pointer mt-12"
                    @click="createAI">
                    <img src="../assets/images/Login/icon_3.svg" />
                    {{ $t('assistant.Begin') }}
                  </div>
                </div>
              </div>

              <div v-if="aiStep === 5" class="mt-[5%]">
                <div class="flex justify-center">
                  <img src="../assets/images/Home/motion_00000_iSpt.png" />
                </div>
                <div class="w-full text-[#4C9BEA] text-[2.1rem] text-center cursor-pointer">
                  {{ $t('assistant.training') }}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
// @ts-nocheck
import { ref, onMounted, onUnmounted, watch } from 'vue'
import Eventbus from "../common/Ts/Eventbus";
import { homeAPI } from "@/common/Api";
import iconSuccess from "@/components/success-icon.vue";
import iconError from "@/components/error-icon.vue";
import { useI18n } from 'vue-i18n'
import { useRouter, useRoute } from 'vue-router'
const { t, locale } = useI18n();

const props = defineProps({
  isPc: {
    type: Boolean,
    default: false,
  },
});

const isNew = ref(false);
const twitterId = ref(''); // twitterId
const twitterAuthToken = ref(''); // twitter的token
const aiStep = ref(1); // 步骤
const taskId = ref(''); // 创建任务后生成的task——id
const isChecked = ref('1'); // 是否选中分析模仿我的过往推文
const isCheckedA = ref(false); // 是否选中模仿帐号
const mimicId = ref(''); // 模仿帐号
const recommendTwitter = ref([]); // 推荐账号list
const currentTwitter = ref(''); // 选中的Twitter账号


watch(mimicId, (val) => {
  if (val?.trim()) {
    isChecked.value = '3'
    currentTwitter.value = ''
    // 有输入
  } else {
    // 没有输入
  }
});


// 新建ai助理
const newClick = () => {
  aiStep.value = 3
  getUserTwitterAccount()
  // isNew.value = true
}
// 授权
const authorize = async () => {
  // let res = await homeAPI.getusertoken({
  //   "code": "MkdOVE5oRjRoOTBvUW1iLXY4N0drME9Kd2JmbVhWYVVFYzE1dWtFR0lnM0RmOjE3NDY1OTkzOTIzNTk6MToxOmFjOjE", //推特授權code
  //   "task_ai_id": 1 //ai任務id
  // })
  aiStep.value = 2
}

// 分析模仿我的过往推文
const check = (id) => {
  isChecked.value = id;
  currentTwitter.value = '';
  mimicId.value = ''
}
// 模仿帐号
// const checkA = () => {
//   isCheckedA.value = true;
//   isChecked.value = false;
// }
// 智能生成AI助理
const createAI = async () => {
  aiStep.value = 5
  let res = await homeAPI.createTemplateInfo({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id,
    task_id: taskId.value,
    mimic_type: isChecked.value === '1' ? 1 : 2,
    ...(isChecked.value === '2' && { user_name: currentTwitter.value || mimicId.value })
  })
  if (res.code === 200) {
    localStorage.removeItem('newFlag');
    getUserTemplateList();
  } else {
    aiStep.value = 3
    ElMessage({
      customClass: "custom-error-message",
      message: t('assistant.Server_busy'),
      icon: iconError,
      type: "error",
      showClose: true,
    });
  }
}

// 模仿模版列表接口
const getUserTemplateList = async () => {
  let res = await homeAPI.getUserTemplateList({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id, //用户id
  });
  if (res.code === 200) {
    localStorage.setItem("templateList", JSON.stringify(res.data));
    Eventbus.emit('newSuccess')
  }
}

// 推荐账号接口
const getUserTwitterAccount = async () => {
  let res = await homeAPI.getUserTwitterAccount({
    // task_ai_id: 321,
    task_ai_id: taskId.value
  });
  if (res.code === 200) {
    recommendTwitter.value = res.data
  }
}

const twitterClick = (item, index) => {
  currentTwitter.value = item.name;
  isChecked.value = '2'
}



// 新建
// const newCreate = () => {
//   aiStep.value = 1
//   taskId.value = ''
//   twitterId.value = ''
//   twitterAuthToken.value = ''
// }

const guideClick = () => {
  Eventbus.emit('guide')
}

// Eventbus.on('newCreate', () => {
//   newCreate()
// })
const isAgain = ref(false);
// 重新生成 data是值，value是aiStep3或者4
Eventbus.on('again', (data, value) => {
  taskId.value = data
  isAgain.value = true
  isNew.value = true // 可选：如果你想确保新建流程开启
  aiStep.value = value
})

const toInfo = async (data) => {
  aiStep.value = 2
  const router = useRouter()
  const route = useRoute()
  // 创建任务
  let res = await homeAPI.createAiTask({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id,
    twitter_id: '',
    twitter_auth_token: '',
  })
  if (res.code === 200) {
    let resA = await homeAPI.getusertoken({
      code: data,
      task_ai_id: res.data.task_id,
    })
    if (resA.code === 200) {
      taskId.value = res.data.task_id
      newClick()
      router.replace({ path: route.path })
    }
  }
}

onMounted(async () => {
  getUserTwitterAccount()
  // 推特授权
  const urlParams = new URLSearchParams(window.location.search);
  const hasState = urlParams.has('state');
  if (hasState) {
    const code = urlParams.get('code');
    toInfo(code);
  } else {
    console.log('state');
  }
});

</script>

<style lang="less" scoped>
/* .bg {
  background: url('../assets/images/Home/new-bg.png');
  background-size: cover;
  background-position: center;
  width: 90.625rem;
  height: 92.5rem;
}

.bg-mobile {
  background: url('../assets/images/Home/bg-mobile.png');
  background-size: cover;
  background-position: center;
  width: 88%;
  height: 70%;
} */
.right-bg {
  /* 毛玻璃效果 */
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.15);
  /* 半透明白 */
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  /* 毛玻璃模糊 */
  -webkit-backdrop-filter: blur(10px);
  /* Safari 支持 */
  border: 1px solid rgba(255, 255, 255, 0.2);
  /* 轻微边框增强质感 */
  color: white;
  // background-color: rgba(39, 39, 39, 1);
  // /* 背景主色灰色 */
  // background-image: radial-gradient(rgba(29, 29, 29, 0.5) 2px, transparent 1px);
  // background-size: 10px 10px;
  min-height: 537px;
  min-width: 700px;
  /* height: 100%; */
  /* 点点间距 */
}

.ponit {
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
  /* font-size: 2.2rem; */
  width: 1.5rem;
  height: 1.5rem;
  background: #19DAFE;
  border-radius: 50%;
}

.right-bg-m {
  background: rgba(255, 255, 255, 0.15);
  /* 半透明白 */
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  /* 毛玻璃模糊 */
  -webkit-backdrop-filter: blur(10px);
  // background-color: rgba(39, 39, 39, 0.7);
  // background-image: radial-gradient(rgba(29, 29, 29, 0.9) 2px, transparent 1px);
  // background-size: 8px 8px;
  height: 48rem;
  overflow: auto;
}
</style>
