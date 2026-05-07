<template>
  <!-- 助理列表 -->
  <div v-show="isAssistant" ref="popupRef"
    class="absolute w-[22rem] left-10 text-[2.2rem] text-[var(--color-white)] z-20 rounded-2xl backdrop-blur-lg bg-white/20">
    <div class="max-h-[30rem] overflow-y-scroll">
      <div v-for="(item, index) in myTaskList" class="flex items-center gap-2 px-6 py-6 cursor-pointer"
        :style="{ background: currentSwitch === index ? 'rgba(255,255,255,0.1)' : '', color: currentSwitch === index ? '#fff' : 'rgba(255, 255, 255, 0.7)' }"
        @click="switchClick(item, index)">
        <img src="../assets/images/Home/icon_20_assistant_nor.svg" />
        <div>{{ item.name?.slice(0, 12) + `${item.name?.length > 12 ? '...' : ''}` }}</div>
      </div>
    </div>
    <div class="flex item-center gap-3 mx-4 px-2 py-6 cursor-pointer"
      style="border-top: 1px solid rgba(217, 217, 217, 0.2)" @click="newClick">
      <img src="../assets/images/NewUI/icon_16_new.svg" class="w-12" />
      <div class="text-[#19DAFE]">{{ $t('home.add') }}</div>
    </div>
  </div>

  <!-- pc -->
  <div v-if="isPc" class="flex justify-center">
    <div v-if="newFlag === false" class="w-full flex justify-center h-[92vh]">
      <div class="w-full flex" :class="isRetract ? 'fixed inset-0 flex items-center justify-center' : 'fixed-m'">
        <!-- 左侧 -->
        <div class="relative w-[145rem] text-center mt-28">
          <div class="text-[4rem] text-white">
            {{ $t('home.aide') }}
          </div>
          <div class="h-[2rem] text-[2.8rem] text-white opacity-50">
            {{ currentName }}
          </div>
          <div class="relative mt-24 w-full h-[65rem] flex justify-center items-center">
            <img src="../assets/images/NewUI/AE_logo.png" class="mt-24" alt="moon" style="max-width: 130%" />
            <!-- 行星轨道 -->
            <div class="absolute w-full h-full pointer-events-none left-[-12%]">
              <div v-for="item in itemsMenu" :key="item.id" class="absolute top-1/2 left-1/2 pointer-events-auto"
                :style="getItemStyle(item)">
                <!-- 内层用于保持文字正立 -->
                <div
                  class="w-[20rem] py-8 flex items-center justify-center gap-4 rounded-full text-[2.3rem] cursor-pointer backdrop-blur"
                  :class="currentBtn === item.id ? 'text-white bg-white/40' : 'text-white/50 bg-white/10'" :style="{
                    transform: `rotate(${-item._angle}deg)`,
                  }" @click="btnClick(item.id)">
                  <img v-if="currentBtn !== item.id" src="../assets/images/Home/select_no.png" class="w-20" />
                  <img v-if="currentBtn === item.id" src="../assets/images/Home/select.png" class="w-20" />
                  <div class="w-[60%] text-left">{{ $t(item.label) }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 4个按钮 -->
          <div class="w-[64%] relative flex justify-between gap-12 m-auto mt-[15rem]">
            <div class="flex-1 text-[2.1rem] text-white" @click="btnClick('1')">
              <div class="text-center cursor-pointer rounded-2xl relative"
                :class="!isOther && currentBtn == '1' ? 'selectBtn' : 'no-selectBtn'">
                <img src="../assets/images/Home/icon_1@2x.png" class="w-20 m-auto" />
                <img src="../assets/images/NewUI/coming_soon.png" class="absolute top-0 right-0" />
              </div>
              <div class="mt-4" :style="{ color: !isOther && currentBtn == '1' ? '#fff' : 'rgba(255, 255, 255, 0.4)' }">
                {{ $t('home.Tasks') }}</div>
            </div>
            <div class="flex-1 text-[2.1rem] text-white" @click="otherClick">
              <div class="text-center cursor-pointer rounded-2xl" :class="isOther ? 'selectBtn' : 'no-selectBtn'">
                <img src="../assets/images/Home/icon_2@2x.png" class="w-20 m-auto" />
              </div>
              <div class="mt-4"
                :style="{ color: isOther || currentBtn == '5' || currentBtn == '6' || currentBtn == '7' ? '#fff' : 'rgba(255, 255, 255, 0.4)' }">
                {{
                  $t('home.assist_task') }}</div>
            </div>
            <div v-if="isOther"
              class="absolute w-[15rem] -top-[22rem] left-[12rem] backdrop-blur-lg bg-white/20 rounded-xl text-[2.2rem]">
              <div class="flex items-center gap-3 px-4 py-7 cursor-pointer hover:bg-[rgba(255,255,255,0.1)]"
                @click="btnClick('5')" :style="{ justifyContent: currentLang === 'en' ? 'left' : 'center' }">
                <img src="../assets/images/NewUI/icon_24_post.svg" />
                <div class="text-white opacity-70">{{ $t('home.twitter') }}</div>
              </div>
              <div class="relative flex items-center gap-3 px-4 py-7 cursor-pointer hover:bg-[rgba(255,255,255,0.1)]"
                @click="btnClick('6')" :style="{ justifyContent: currentLang === 'en' ? 'left' : 'center' }">
                <img src="../assets/images/NewUI/icon_24_reply.svg" />
                <div class="text-white opacity-70">{{ $t('home.reply') }}</div>
                <img src="../assets/images/NewUI/coming.png" class="w-[10rem] absolute top-0 -right-10" />
              </div>
              <div class="relative flex items-center gap-3 px-4 py-7 cursor-pointer hover:bg-[rgba(255,255,255,0.1)]"
                @click="btnClick('7')" :style="{ justifyContent: currentLang === 'en' ? 'left' : 'center' }">
                <img src="../assets/images/NewUI/icon_24_comment.svg" />
                <div class="text-white opacity-70">{{ $t('home.leave_word') }}</div>
                <img src="../assets/images/NewUI/coming.png" class="w-[10rem] absolute top-0 -right-10" />
              </div>
            </div>
            <div class="flex-1 text-[2.1rem] text-white" @click="btnClick('3')">
              <div class="text-center cursor-pointer rounded-2xl"
                :class="!isOther && currentBtn == '3' ? 'selectBtn' : 'no-selectBtn'">
                <img src="../assets/images/Home/icon_3@2x.png" class="w-20 m-auto" />
              </div>
              <div class="mt-4" :style="{ color: !isOther && currentBtn == '3' ? '#fff' : 'rgba(255, 255, 255, 0.4)' }">
                {{ $t('home.Train') }}</div>
            </div>
            <div class="flex-1 text-[2.1rem] text-white" @click="btnClick('4')">
              <div class="text-center cursor-pointer relative rounded-2xl"
                :class="!isOther && currentBtn == '4' ? 'selectBtn' : 'no-selectBtn'">
                <img src="../assets/images/Home/icon_4@2x.png" class="w-20 m-auto" />
                <img src="../assets/images/NewUI/coming_soon.png" class="absolute top-0 right-0" />
              </div>
              <div class="mt-4" :style="{ color: !isOther && currentBtn == '4' ? '#fff' : 'rgba(255, 255, 255, 0.4)' }">
                {{ $t('home.Rewards') }}</div>
            </div>
          </div>

        </div>

        <!-- 右侧 -->
        <div class="w-full">
          <div class="w-full mt-[14rem] relative right-bg">
            <!-- <img src="../assets/images/Home/bg@2x.png" /> -->
            <!-- 自动任务 -->
            <div v-show="currentBtn == '1'" class="w-full">
              <div class="flex items-start gap-8 p-12 pb-14" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-7"></div>
                </div>
                <div class="text-[3.7rem] text-white">{{ $t('home.title') }}</div>
              </div>

              <!-- 结合热点自动发推 -->
              <div class="flex justify-between items-center px-12 py-14"
                style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div v-show="currentExpand === '' || currentExpand !== '1'"
                  class="flex items-center gap-6 cursor-pointer" @click="expandClick('1')">
                  <img src="../assets/images/Home/icon_24_post.png" class="w-16" />
                  <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.auto_post') }}</div>
                  <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-6" />
                </div>
                <div v-show="currentExpand === '1'" class="flex items-center gap-6 cursor-pointer"
                  @click="putClick('1')">
                  <img src="../assets/images/Home/icon_24_post.png" class="w-16" />
                  <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.auto_post') }}</div>
                  <img src="../assets/images/Assets/icon_8_upwards@2x.png" class="w-6" />
                </div>
                <div id="filterY" class="font-PF-m rounded-2xl">
                  <el-switch style="--el-switch-on-color: var(--color-white); --el-switch-off-color: #ccc"
                    v-model="tweetSwitch" />
                </div>

              </div>
              <div v-show="currentExpand === '1'" style="background: rgba(0,0,0,0.2);">
                <div class="w-full flex items-center gap-24 text-[2.5rem] px-12 py-10"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="text-white opacity-70">{{ $t('home.post_interval') }}</div>
                  <div class="flex-1 px-4 mb-10 mt-2 slider">
                    <el-slider class="slider-mark-color" :min="0.5" :max="144" v-model="runCycle" :marks="steps"
                      @change="tweetChange" />
                  </div>
                  <div
                    class="w-[20rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                    <input ref="inputRef" placeholder="0.5 ~ 144"
                      class="w-[70%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                      v-model="runCycle" />
                    <div class="opacity-70">
                      {{ $t('home.hour') }}
                    </div>
                  </div>
                </div>
                <div class="w-full flex items-center gap-24 text-[2.5rem] px-12 py-10"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="text-white opacity-70">{{ $t('home.post_language') }}</div>
                  <div class="flex-1 flex flex-wrap justify-between">
                    <div v-for="(item, index) in Language"
                      :class="currentLanguage === index ? 'flex-1 timeBtn-sel' : 'flex-1 timeBtn'"
                      @click="languageClick(item, index)">
                      {{ currentLang === 'en' ? item.content_en : item.content_cn }}
                    </div>
                  </div>
                </div>
                <div class="w-full flex items-center gap-24 text-[2.5rem] px-12 py-10"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="text-white opacity-70">{{ $t('home.Tweet_Length') }}</div>
                  <div class="flex-1 flex flex-wrap justify-between">
                    <div v-for="(item, index) in Tweet"
                      :class="currentLength === index ? 'flex-1 timeBtn-sel' : 'flex-1 timeBtn'"
                      @click="lengthClick(item, index)">
                      {{ currentLang === 'en' ? item.content_en : item.content_cn }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- 自动回复@我和留言推文 -->
              <div class="flex justify-between items-center px-12 py-14"
                style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div v-show="currentExpand === '' || currentExpand !== '2'"
                  class="flex items-center gap-6 cursor-pointer" @click="expandClick('2')">
                  <img src="../assets/images/Home/icon_24_reply.png" class="w-16" />
                  <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.auto_reply') }}@{{
                    $t('home.auto_replyA')
                    }}</div>
                  <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-6" />
                </div>
                <div v-show="currentExpand === '2'" class="flex items-center gap-6 cursor-pointer"
                  @click="putClick('2')">
                  <img src="../assets/images/Home/icon_24_reply.png" class="w-16" />
                  <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.auto_reply') }}@{{
                    $t('home.auto_replyA')
                    }}</div>
                  <img src="../assets/images/Assets/icon_8_upwards@2x.png" class="w-6" />
                </div>
                <div id="filterY" class="font-PF-m rounded-2xl">
                  <el-switch style="--el-switch-on-color: var(--color-white); --el-switch-off-color: #ccc"
                    v-model="tweetSwitchA" />
                </div>
              </div>
              <div v-show="currentExpand === '2'" style="background: rgba(0,0,0,0.2);">
                <div class="w-full flex items-center gap-24 text-[2.5rem] px-12 py-10"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="text-white opacity-70">{{ $t('home.reply_ceiling') }}</div>
                  <div class="flex-1 px-4 mb-10 mt-2 slider">
                    <el-slider class="slider-mark-color" :max="100" v-model="dayReplyNum" :marks="replySteps"
                      @change="replyNumChange" />
                  </div>
                  <div
                    class="w-[20rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                    <input ref="inputRef" :placeholder="$t('home.limit')"
                      class="w-[80%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                      v-model="dayReplyNum" />
                    <div class="opacity-70">
                      {{ $t('home.replies') }}
                    </div>
                  </div>
                </div>
                <div class="w-full flex items-center gap-24 text-[2.5rem] px-12 py-10"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="text-white opacity-70">{{ $t('home.reply_time') }}</div>
                  <div class="flex-1 px-4 mb-10 mt-2 slider">
                    <el-slider class="slider-mark-color" :max="8" v-model="replyTime" :marks="timeSteps"
                      @change="replyTimeChange" />
                  </div>
                  <div
                    class="w-[20rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                    <input ref="inputRef" :placeholder="$t('home.time_placeholder')"
                      class="w-[80%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                      v-model="replyTime" />
                    <div class="opacity-70">
                      {{ $t('home.Minutes') }}
                    </div>
                  </div>
                </div>
              </div>
              <!-- 自动留言关注者推文 -->
              <div class="flex justify-between items-center px-12 py-14"
                style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div v-show="currentExpand === '' || currentExpand !== '3'"
                  class="flex items-center gap-6 cursor-pointer" @click="expandClick('3')">
                  <img src="../assets/images/Home/icon_24_comment.png" class="w-16" />
                  <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.auto_message') }}</div>
                  <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-6" />
                </div>
                <div v-show="currentExpand === '3'" class="flex items-center gap-6 cursor-pointer"
                  @click="putClick('3')">
                  <img src="../assets/images/Home/icon_24_comment.png" class="w-16" />
                  <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.auto_message') }}</div>
                  <img src="../assets/images/Assets/icon_8_upwards@2x.png" class="w-6" />
                </div>
                <div id="filterY" class="font-PF-m rounded-2xl">
                  <el-switch style="--el-switch-on-color: var(--color-white); --el-switch-off-color: #ccc"
                    v-model="tweetSwitchB" />
                </div>
              </div>
              <div v-show="currentExpand === '3'" style="background: rgba(0,0,0,0.2);">
                <div class="w-full flex items-center gap-24 text-[2.5rem] px-12 py-10"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="text-white opacity-70">{{ $t('home.reply_ceiling') }}</div>
                  <div class="flex-1 px-4 mb-10 mt-2 slider">
                    <el-slider class="slider-mark-color" :max="100" v-model="dayMessageNum" :marks="replySteps"
                      @change="messageNumChange" />
                  </div>
                  <div
                    class="w-[20rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                    <input ref="inputRef" :placeholder="$t('home.limit')"
                      class="w-[80%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                      v-model="dayMessageNum" />
                    <div class="opacity-70">
                      {{ $t('home.comments') }}
                    </div>
                  </div>
                </div>
                <div class="w-full flex items-center gap-24 text-[2.5rem] px-12 py-10"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="text-white opacity-70">{{ $t('home.reply_time') }}</div>
                  <div class="flex-1 px-4 mb-10 mt-2 slider">
                    <el-slider class="slider-mark-color" :max="8" v-model="commentTime" :marks="timeSteps"
                      @change="messageTimeChange" />
                  </div>
                  <div
                    class="w-[20rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                    <input ref="inputRef" :placeholder="$t('home.time_placeholder')"
                      class="w-[80%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                      v-model="commentTime" />
                    <div class="opacity-70">
                      {{ $t('home.Minutes') }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="w-full flex justify-between items-center p-12">
                <div class="text-white text-[2.5rem] opacity-50">{{ $t('home.daily_post') }} : {{ editInfo?.send_total
                }}/{{ day_tweet_limit }}
                </div>
                <div class="flex items-center gap-4">
                  <img src="../assets/images/Home/icon_20_point@2x.png" class="w-12" />
                  <div class="text-white text-[2.5rem] opacity-50">{{ $t('home.post_use') }} : {{ tweet_deduct }} Points
                  </div>
                </div>
              </div>

              <div class="flex justify-center pb-20 mt-20 gap-6">
                <div class="w-[24rem] text-white text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  @click="cancelClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.Cancel') }}
                </div>
                <div class="w-[24rem] text-[#644C15] text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(0)">
                  {{ $t('home.save') }}
                </div>
              </div>
            </div>

            <!-- 辅助任务 -->
            <div v-show="currentBtn == '5'" class="w-full">
              <div class="flex items-start gap-8 mx-12 py-14" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-5"></div>
                </div>
                <div class="text-[3.7rem] text-white">{{ $t('home.post_title') }}</div>
              </div>
              <div class="flex justify-between items-center px-12 py-14">
                <div class="flex items-center gap-6">
                  <img src="../assets/images/Home/icon_24_post.png" class="w-16" />
                  <div class="text-white text-[2.8rem] opacity-70 mt-1">{{ $t('home.post_tweets') }}</div>
                </div>
              </div>
              <div class="mx-12" style="background: rgba(0, 0, 0, 0.30);">
                <textarea :placeholder="!tweetsInfo ? 'loading...' : $t('home.Please')"
                  class="w-full h-[40rem] px-4 py-4 text-[2.5rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                  v-model="tweetsInfo"
                  style="max-height: 40rem; border: 1px solid rgba(255, 255, 255, 0.30)"></textarea>
              </div>

              <div class="flex justify-center gap-6 mt-20">
                <div class="w-[24rem] text-white text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="border: 1px solid rgba(255,255,255,0.7);" @click="againClick">
                  {{ $t('home.again') }}
                </div>
                <div class="w-[24rem] text-[#020C16] text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="goTwitter">
                  {{ $t('home.go_x') }}
                </div>
              </div>
            </div>
            <div v-show="currentBtn == '6'" class="w-full">
              <div v-if="!isReply">
                <div class="flex items-start gap-8 mx-12 py-14" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div>
                    <div class="ponit mt-5"></div>
                  </div>
                  <div class="text-[3.7rem] text-white">{{ $t('home.reply_title') }} <br />{{ $t('home.reply_titleA')
                    }}@{{ $t('home.reply_titleB') }}</div>
                </div>
                <div class="h-[65rem] overflow-y-scroll">
                  <div class="flex justify-between items-center mx-12 py-14 "
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" v-for="(item, index) in tweetReplyList">
                    <div class="w-full flex justify-between items-center cursor-pointer gap-6"
                      @click="replyClick(item)">
                      <div>
                        <!-- <div class="text-white text-[2.8rem] opacity-70">Yarad2636201发布推文@我</div> -->
                        <div class="text-white text-[2.4rem] opacity-50 mt-2">{{ item.text }}</div>
                      </div>
                      <div>
                        <div class="w-16">
                          <img src="../assets/images/Home/icon_24_reply@2x.png" />
                        </div>
                        <div class="text-white text-[2.4rem] opacity-50 text-center mt-2">{{
                          daysAgoFromTimestamp(item.created_at)
                        }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="isReply">
                <div class="flex items-start gap-8 mx-12 py-14" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div>
                    <div class="ponit mt-4"></div>
                  </div>
                  <div class="text-[3.7rem] text-white">{{ $t('home.reply_title') }}</div>
                </div>
                <div class="flex justify-between items-center mx-12 py-14 "
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="w-full flex justify-between items-center gap-6">
                    <div>
                      <!-- <div class="text-white text-[2.8rem] opacity-70">Yarad2636201发布推文@我</div> -->
                      <div class="text-white text-[2.4rem] opacity-50 mt-2">{{ currentReplyData.text }}</div>
                    </div>
                  </div>
                </div>
                <div class="flex justify-between items-center px-12 py-14">
                  <div class="flex items-center gap-6">
                    <img src="../assets/images/Home/icon_24_reply.png" class="w-16" />
                    <div class="text-white text-[2.8rem] opacity-70 mt-1">{{ $t('home.reply_tweet') }}</div>
                  </div>
                </div>
                <div class="mx-12" style="background: rgba(0, 0, 0, 0.30);">
                  <textarea :placeholder="!tweetsInfo ? 'Loading...' : $t('home.Please')"
                    class="w-full h-[30rem] px-4 py-4 text-[2.5rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    v-model="tweetsInfo"
                    style="max-height: 30rem; border: 1px solid rgba(255, 255, 255, 0.30)"></textarea>
                </div>
                <div
                  class="absolute bottom-20 left-10 flex items-center gap-2 text-white text-[2.7rem] opacity-70 cursor-pointer"
                  @click="goBack">
                  <img src="../assets/images/Home/icon_left.svg" />
                  {{ $t('home.back') }}
                </div>
                <div class="flex justify-center gap-6 mt-14 pb-14">
                  <div class="w-[24rem] text-white text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                    style="border: 1px solid rgba(255,255,255,0.7);" @click="againClick">
                    {{ $t('home.again') }}
                  </div>
                  <div class="w-[24rem] text-[#020C16] text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                    style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="goTwitter('reply')">
                    {{ $t('home.go_x') }}
                  </div>
                </div>
              </div>

            </div>


            <div v-show="currentBtn == '7'" class="w-full">
              <div v-if="!isMessage">
                <div class="flex items-start gap-8 mx-12 py-14" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div>
                    <div class="ponit mt-5"></div>
                  </div>
                  <div class="text-[3.7rem] text-white">{{ $t('home.message_title') }} <br />{{
                    $t('home.message_titleA') }}</div>
                </div>
                <div class="h-[65rem] overflow-y-scroll">
                  <div class="flex justify-between items-center mx-12 py-14"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" v-for="(item, index) in tweetMessageList">
                    <div class="w-full flex justify-between items-center gap-6 cursor-pointer"
                      @click="messageClick(item)">
                      <div>
                        <!-- <div class="text-white text-[2.8rem] opacity-70">Yarad2636201发表推文</div> -->
                        <div class="text-white text-[2.4rem] opacity-50 mt-2">{{ item?.text }}</div>
                      </div>
                      <div>
                        <div class="w-16">
                          <img src="../assets/images/Home/icon_24_comment_1.png" />
                        </div>
                        <div class="text-white text-[2.4rem] opacity-50 text-center mt-2">{{
                          daysAgoFromTimestamp(item.created_at)
                          }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="isMessage">
                <div class="flex items-start gap-8 mx-12 py-14" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div>
                    <div class="ponit mt-4"></div>
                  </div>
                  <div class="text-[3.7rem] text-white">{{ $t('home.message_title') }}</div>
                </div>
                <div class="flex justify-between items-center mx-12 py-14 "
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="w-full flex justify-between items-center gap-6">
                    <div>
                      <!-- <div class="text-white text-[2.8rem] opacity-70">Yarad2636201发布推文@我</div> -->
                      <div class="text-white text-[2.4rem] opacity-50 mt-2">{{ currentMessageData.text }}</div>
                    </div>
                  </div>
                </div>
                <div class="flex justify-between items-center px-12 py-14">
                  <div class="flex items-center gap-6">
                    <img src="../assets/images/Home/icon_24_reply.png" class="w-16" />
                    <div class="text-white text-[2.8rem] opacity-70 mt-1">{{ $t('home.generate') }}</div>
                  </div>
                </div>
                <div class="mx-12" style="background: rgba(0, 0, 0, 0.30);">
                  <textarea :placeholder="!tweetsInfo ? 'Loading...' : $t('home.Please')"
                    class="w-full h-[30rem] px-4 py-4 text-[2.5rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    v-model="tweetsInfo"
                    style="max-height: 30rem; border: 1px solid rgba(255, 255, 255, 0.30)"></textarea>
                </div>
                <div
                  class="absolute bottom-20 left-10 flex items-center gap-2 text-white text-[2.7rem] opacity-70 cursor-pointer"
                  @click="goBack">
                  <img src="../assets/images/Home/icon_left.svg" />
                  {{ $t('home.back') }}
                </div>
                <div class="flex justify-center gap-6 mt-14 pb-14">
                  <div class="w-[24rem] text-white text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                    style="border: 1px solid rgba(255,255,255,0.7);" @click="againClick">
                    {{ $t('home.again') }}
                  </div>
                  <div class="w-[24rem] text-[#020C16] text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                    style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);"
                    @click="goTwitter('message')">
                    {{ $t('home.go_x') }}
                  </div>
                </div>
              </div>


            </div>

            <!-- 训练Nold AI -->
            <div v-show="currentBtn == '3' && !templateFlag && !isRadioTemp && !isInputTemp && !isHot" class="w-full">
              <div class="flex justify-between mx-12 py-20" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div class="flex items-start gap-8">
                  <div class="ponit mt-7"></div>
                  <div class="text-[3.7rem] text-white">{{ $t('home.train_title') }}</div>
                </div>

                <div v-if="countdown > 0" class="flex items-center gap-4 text-white cursor-pointer">
                  <el-tooltip class="item" effect="dark" placement="top" popper-class="w-[30rem] ">
                    <template #content>
                      <div>
                        <p class="text-[2rem] text-[var(--color-white)] mt-2" style="line-height: 1.5">
                          {{ $t('home.again_tip') }}{{ formatCountdown }}
                        </p>
                      </div>
                    </template>
                    <div class="flex items-center text-[3.5rem] gap-4">
                      <img src="../assets/images/NewUI/icon_40_refresh@2x.png" class="w-12" />
                      <div class="opacity-70">{{ $t('home.again') }}</div>
                    </div>
                  </el-tooltip>
                </div>
                <div v-else class="flex items-center gap-4 text-[#26E5FF] text-[3.5rem] cursor-pointer"
                  @click="againClickA">
                  <img src="../assets/images/NewUI/icon_40_refresh@2x.png" class="w-12" />
                  {{ $t('home.againA') }}
                </div>
              </div>
              <div class="px-12 cursor-pointer" style="background: rgba(0,0,0,0.2);">
                <div class="flex justify-between items-center">
                  <div class="flex-1 flex justify-center items-center gap-6 py-24"
                    style="border-right: 1px solid rgba(255,255,255,0.1); border-bottom: 1px solid rgba(255,255,255,0.1);"
                    @click="templateClick(1)">
                    <img src="../assets/images/Home/icon_24_train_1@2x.png" class="w-20" />
                    <div class="text-[3.1rem] text-white opacity-70">{{ $t('home.input_A') }}</div>
                  </div>
                  <div class="flex-1 flex justify-center items-center gap-6 py-24"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" @click="templateClick(2)">
                    <img src="../assets/images/Home/icon_24_train_2@2x.png" class="w-20" />
                    <div class="text-[3.1rem] text-white opacity-70">{{ $t('home.input_B') }}</div>
                  </div>
                </div>
                <div class="flex justify-between items-center">
                  <div class="flex-1 flex justify-center items-center gap-6 py-24"
                    style="border-right: 1px solid rgba(255,255,255,0.1); border-bottom: 1px solid rgba(255,255,255,0.1);"
                    @click="templateClick(3)">
                    <img src="../assets/images/Home/icon_24_train_3@2x.png" class="w-20" />
                    <div class="text-[3.1rem] text-white opacity-70">{{ $t('home.input_C') }}</div>
                  </div>
                  <div class="flex-1 flex justify-center items-center gap-6 py-24"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" @click="templateClick(5)">
                    <img src="../assets/images/Home/icon_24_train_4@2x.png" class="w-20" />
                    <div class="text-[3.1rem] text-white opacity-70">{{ $t('home.input_D') }}</div>
                  </div>
                </div>
                <div class="flex justify-between items-center">
                  <div class="flex-1 flex justify-center items-center gap-6 py-24"
                    style="border-right: 1px solid rgba(255,255,255,0.1);border-bottom: 1px solid rgba(255,255,255,0.1);"
                    @click="templateClick(6)">
                    <img src="../assets/images/Home/icon_24_train_5@2x.png" class="w-20" />
                    <div class="text-[3.1rem] text-white opacity-70">{{ $t('home.input_E') }}</div>
                  </div>
                  <div class="flex-1 flex justify-center items-center gap-6 py-24"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" @click="templateClick(7)">
                    <img src="../assets/images/Home/icon_24_train_6@2x.png" class="w-20" />
                    <div class="text-[3.1rem] text-white opacity-70">{{ $t('home.input_F') }}</div>
                  </div>
                </div>
                <div class="flex justify-between items-center">
                  <div class="flex-1 flex justify-center items-center gap-6 py-24"
                    style="border-right: 1px solid rgba(255,255,255,0.1);border-bottom: 1px solid rgba(255,255,255,0.1);"
                    @click="inputTemplate(2)">
                    <img src="../assets/images/Home/icon_24_train_7@2x.png" class="w-20" />
                    <div class="text-[3.1rem] text-white opacity-70">{{ $t('home.input_G') }}</div>
                  </div>
                  <div class="flex-1 flex justify-center items-center gap-6 py-24"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" @click="hotClick">
                    <img src="../assets/images/Home/icon_24_train_8@2x.png" class="w-20" />
                    <div class="text-[3.1rem] text-white opacity-70">{{ $t('home.input_H') }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 多选模版 -->
            <div v-show="currentBtn == '3' && templateFlag && currentTemplate !== 7">
              <div class="flex items-start gap-8 mx-12 py-20" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-5"></div>
                </div>
                <div v-if="currentTemplate == 1" class="text-[3.7rem] text-white">{{ $t('home.modal_A') }}</div>
                <div v-if="currentTemplate == 2" class="text-[3.7rem] text-white">{{ $t('home.modal_B') }}</div>
                <div v-if="currentTemplate == 3" class="text-[3.7rem] text-white">{{ $t('home.modal_C') }}</div>
                <div v-if="currentTemplate == 5" class="text-[3.7rem] text-white">{{ $t('home.modal_D') }}</div>
                <div v-if="currentTemplate == 6" class="text-[3.7rem] text-white">{{ $t('home.modal_E') }}</div>
              </div>
              <div class="flex items-center gap-6 cursor-pointer px-12 py-16" @click="trainExpandClick">
                <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.text') }}</div>
                <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-6" />
              </div>
              <div v-show="isTrainExpand" class="h-[25rem] p-10" style="background: rgba(0, 0, 0, 0.20);">
                <div class="flex flex-wrap gap-6 ">
                  <div v-for="(item, index) in templateData"
                    class="text-white text-[2.5rem] border border-[#343639] rounded-[0.7rem] py-4 px-10"
                    :style="{ background: selectedIndex === index ? 'linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)' : selectedTags.includes(index) ? 'linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)' : '', color: selectedIndex === index ? '#020C16' : selectedTags.includes(index) ? '#020C16' : '' }"
                    @click="selectTag(item, index)">{{ currentLang === 'zh' ? item['zh-CN']?.label : item?.en?.label }}
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-6 cursor-pointer p-16" @click="trainExpandClick">
                <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.Advance') }}</div>
                <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-6" />
              </div>

              <div v-show="!isTrainExpand" class="h-[25rem] p-10" style="background: rgba(0, 0, 0, 0.20);">
                <div class="mx-12" style="background: rgba(0, 0, 0, 0.30);">
                  <textarea v-if="currentTemplate == 1" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.5rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 18rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="contentTypeShow"></textarea>
                  <textarea v-if="currentTemplate == 2" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.5rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 18rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="structuralModeShow"></textarea>
                  <textarea v-if="currentTemplate == 3" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.5rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 18rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="toneStyleShow"></textarea>
                  <textarea v-if="currentTemplate == 4" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.5rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 18rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="domainKeywords"></textarea>
                  <textarea v-if="currentTemplate == 5" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.5rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 18rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="interactiveModeShow"></textarea>
                  <textarea v-if="currentTemplate == 6" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.5rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 18rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="formatPreferenceShow"></textarea>

                </div>
                <div v-if="currentTemplate == 1" class="text-[2.1rem] text-white text-center opacity-50">{{
                  $t('home.notes_A') }}</div>
                <div v-if="currentTemplate == 2" class="text-[2.1rem] text-white text-center opacity-50">{{
                  $t('home.notes_B') }}</div>
                <div v-if="currentTemplate == 3" class="text-[2.1rem] text-white text-center opacity-50">{{
                  $t('home.notes_C') }}</div>
                <div v-if="currentTemplate == 4" class="text-[2.1rem] text-white text-center opacity-50">{{
                  $t('home.notes_D') }}</div>
                <div v-if="currentTemplate == 5" class="text-[2.1rem] text-white text-center opacity-50">{{
                  $t('home.notes_E') }}</div>
                <div v-if="currentTemplate == 6" class="text-[2.1rem] text-white text-center opacity-50">{{
                  $t('home.notes_F') }}</div>
              </div>

              <div class="flex justify-center gap-6 mt-20">
                <div class="w-[24rem] text-white text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  @click="backClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.back') }}
                </div>
                <div class="w-[24rem] text-[#020C16] text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(1)">
                  {{ $t('home.save') }}
                </div>
              </div>
            </div>

            <!-- 设置目的导向 -->
            <div v-show="currentBtn == '3' && templateFlag && currentTemplate === 7">
              <div class="flex items-start gap-8 mx-12 py-20" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-5"></div>
                </div>
                <div class="text-[3.7rem] text-white">{{ $t('home.modal_F') }}</div>
              </div>
              <div class="flex items-center gap-6 cursor-pointer px-12 mt-8">
                <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.Options') }}</div>
              </div>
              <div class="mx-10 py-12" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div class="flex flex-wrap gap-6">
                  <div v-for="(item, index) in templateData"
                    class="text-white text-[2.5rem] rounded-[0.7rem] py-4 px-10"
                    :style="{ background: purposeSelectedIndex === index ? 'linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)' : '', border: '1px solid rgba(255, 255, 255, 0.30)', color: purposeSelectedIndex === index ? '#020C16' : '' }"
                    @click="selectTag(item, index)">{{ currentLang === 'zh' ? item['zh-CN']?.label : item?.en?.label }}
                  </div>
                </div>
              </div>
              <div v-if="purposeOriented == 'Use the reply to promote your product, service, or brand.'">
                <div class="flex items-center gap-6 cursor-pointer px-12 mt-8">
                  <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.Positioning') }}</div>
                </div>
                <div class="px-10 mt-6">
                  <!-- 目的导向-项目定位 -->
                  <textarea :placeholder="$t('home.Please')"
                    class="w-full h-[16rem] px-4 py-4 text-[2.5rem] text-white rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="max-height: 16rem; border: 1px solid rgba(255, 255, 255, 0.30); background: rgba(0, 0, 0, 0.30);"
                    v-model="positioning"></textarea>
                </div>
                <div class="text-[2.1rem] text-white text-center opacity-50">{{ $t('home.product') }}</div>
              </div>
              <div class="flex justify-center gap-6 mt-20">
                <div class="w-[24rem] text-white text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  @click="backClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.back') }}
                </div>
                <div class="w-[24rem] text-[#020C16] text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(1)">
                  {{ $t('home.save') }}
                </div>
              </div>
            </div>

            <!-- 输入模版-输入关键词 -->
            <div v-show="currentBtn == '3' && isInputTemp">
              <div class="flex items-start gap-8 mx-12 py-20" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-5"></div>
                </div>
                <div class="text-[3.7rem] text-white">{{ $t('home.modal_G') }}</div>
              </div>
              <div class="flex justify-between items-center gap-6 cursor-pointer p-12">
                <div class="text-white text-[2.5rem] opacity-70">{{ $t('home.topic') }}</div>
                <div class="flex items-center justify-end gap-4 cursor-pointer" @click="tweetCheck">
                  <img v-if="!isTweet" src="../assets/images/Home/icon_16_check_n@2x.png" class="w-10 mt-0.5" />
                  <img v-else src="../assets/images/Home/icon_16_check_s@2x.png" class="w-10 mt-0.5" />
                  <div class="text-[2.5rem] text-white">{{ $t('home.AttchToTweet') }}</div>
                </div>
              </div>
              <div class="px-10">
                <div v-for="(item, index) in titleList"
                  class="text-white text-[2.7rem] mobile:text-[2.3rem] text-center">
                  <textarea :placeholder="$t('home.Please')"
                    class="w-full h-[32rem] px-4 py-4 text-[2.5rem] text-white rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="max-height: 32rem; border: 1px solid rgba(255, 255, 255, 0.30); background: rgba(0, 0, 0, 0.30);"
                    v-model="item.model.value"></textarea>
                </div>

              </div>
              <div class="text-[2.1rem] text-white text-center opacity-50 mt-10">{{ $t('home.notes_G') }}</div>

              <div class="flex justify-center gap-6 mt-20">
                <div class="w-[24rem] text-white text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  @click="backClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.back') }}
                </div>
                <div class="w-[24rem] text-[#020C16] text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(1)">
                  {{ $t('home.save') }}
                </div>
              </div>
            </div>

            <!-- 热点模版 -->
            <div v-show="currentBtn == '3' && isHot">
              <div class="flex items-start gap-8 mx-12 py-16" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-5"></div>
                </div>
                <div class="text-[3.7rem] text-white">{{ $t('home.modal_H') }}</div>
              </div>
              <div class="w-[80%] flex justify-center mt-10 m-auto">
                <div v-for="(item, index) in hotTab"
                  :class="currentHot === index ? 'flex-1 timeBtn-sel' : 'flex-1 timeBtn'"
                  @click="hotTabClick(item, index)">
                  {{ $t(`${item.value}`) }}
                </div>
              </div>
              <div v-if="currentHot === 0">
                <div class="flex justify-center py-20">
                  <img src="../assets/images/Home/icon_hot.png" class="w-[22rem]" />
                </div>
                <div class="w-[80%] text-[2.7rem] text-white text-center opacity-50 m-auto mt-10">
                  {{ $t('home.hot_title') }}</div>
              </div>
              <div v-if="currentHot === 1">
                <div class="mx-10 py-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="flex justify-between text-white text-[2.7rem]">
                    <div>{{ $t('home.setUp_hot') }}:</div>
                    <div class="flex items-center gap-2 cursor-pointer" @click="clearClick"><img
                        src="../assets/images/Home/icon_16_clear.svg" class="" />{{ $t('home.claer_hot') }}</div>
                  </div>
                  <textarea :placeholder="$t('home.Please')"
                    class="w-full h-[19rem] px-4 py-4 text-[2.5rem] text-white rounded-[0.7rem] placeholder:text-[var(--color-666666)] mt-6"
                    style="max-height: 19rem; border: 1px solid rgba(255, 255, 255, 0.30); background: rgba(0, 0, 0, 0.30);"
                    v-model="hotTag"></textarea>
                  <div class="flex justify-center text-white text-[2.1rem] opacity-50 mt-4">
                    {{ $t('home.hot_notes') }}
                  </div>
                </div>
                <div class="text-white text-[2.7rem] p-10">
                  <div>{{ $t('home.hot_titleA') }}:</div>
                  <input
                    class="w-full h-[6rem] rounded-[0.7rem] px-4 text-[2.5rem] text-white border border-[#343639] placeholder:text-[var(--color-666666)] mt-4"
                    style="background: rgba(0, 0, 0, 0.30);" type="text" :placeholder="$t('home.hot_placeholder')"
                    v-model="hotValue" />

                  <div class="flex flex-wrap mobile:text-[1.7rem] gap-4 mt-10 overflow-y-scroll"
                    style="max-height: 15rem;">
                    <div v-for="(item, index) in hotData"
                      class="text-white border border-[rgba(255,255,255,0.3)] rounded-[0.7rem] py-4 px-10"
                      :style="{ background: selectedIndex === index ? 'linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)' : selectedTags.includes(index) ? 'linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)' : '', color: selectedIndex === index ? '#020C16' : selectedTags.includes(index) ? '#020C16' : '' }"
                      @click="hotSelectTag(item, index)">
                      {{ item }}
                    </div>
                  </div>

                  <div class="w-full py-4 border border-[#19DAFE] text-[#26E5FF] rounded-[3rem] text-center mt-8"
                    style="background: rgba(25,218,254,0.1)" @click="hotSearch">
                    <template v-if="isLoading">
                      <span
                        class="animate-spin inline-block mr-2 border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
                      {{ $t('home.Searching') }}
                    </template>
                    <template v-else>
                      {{ $t('home.hot_search') }}
                    </template>
                  </div>
                </div>

              </div>

              <div class="flex justify-center gap-6 " :class="currentHot === 0 ? 'mt-28' : 'mt-10 pb-10'">
                <div class="w-[24rem] text-white text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  @click="backClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.back') }}
                </div>
                <div class="w-[24rem] text-[#020C16] text-[3rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(0)">
                  {{ $t('home.save') }}
                </div>
              </div>

            </div>


            <!-- 领取奖励 -->
            <div v-show="currentBtn == '4'" class="w-full">
              <div class="flex items-start gap-8 mx-12 py-14" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-5"></div>
                </div>
                <div class="text-[3.7rem] text-white">{{ $t('home.rewards') }}</div>
              </div>
              <div class="mx-12">
                <div v-for="(item, index) in taskData" class="relative mt-10">
                  <img src="../assets/images/Home/card_m@2x.png" class="w-[100%] h-[16rem]" />
                  <div class="absolute top-0 left-0 w-full h-full flex flex-col justify-center px-16">
                    <div class="flex items-center justify-between">
                      <div class="w-[72%] flex flex-col justify-center gap-6">
                        <div class="flex items-center gap-4">
                          <img src="../assets/images/Home/icon_40_gift@2x.png" class="w-[4.5rem]" />
                          <div class="text-[2.8rem] text-white mt-1">
                            <div v-html="currentLang === 'en' ? item.name_en : item.name"></div>
                          </div>
                        </div>
                        <div class="text-[2.1rem] text-white opacity-70">
                          <div v-html="currentLang === 'en' ? item.description_en : item.description"></div>
                        </div>
                      </div>
                      <div class="w-[20rem] flex justify-center mt-4">
                        <div v-if="item.status == 0"
                          class="w-[20rem] flex justify-center items-center py-6 bg-[#FCDB8D] text-[#644C15] text-[2.1rem] rounded-[4rem]"
                          @click="submitTask(item)">
                          {{ $t('home.Retweet_Now') }}
                        </div>
                        <div class="w-full " v-if="item.status == 1">
                          <div
                            class="w-[20rem] flex justify-center items-center py-6 text-black text-[2.1rem] rounded-[4rem] cursor-pointer"
                            :style="{ background: item.taskCountdown > 0 ? 'rgba(255,255,255,0.5)' : '#fff' }"
                            @click="completeTask(item)">
                            {{ $t('home.Claim_Reward') }}
                          </div>
                          <div v-if="item.taskCountdown > 0"
                            class="w-[20rem] flex justify-center items-center text-[#19A33E] text-[1.7rem] mt-4">
                            <img src="../assets/images/Home/icon_20_lasttime.svg" />{{ $t('home.Claim_in') }}: {{
                              getCountdown(item.taskCountdown) }}
                          </div>
                        </div>
                        <div v-if="item.status == 2"
                          class="w-[20rem] flex justify-center items-center py-6 text-black text-[2.1rem] rounded-[4rem] cursor-pointer"
                          style="background: rgba(255,255,255,0.5)">
                          {{ $t('home.Claimed') }}
                        </div>
                      </div>
                    </div>


                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>

    <div v-if="newFlag === true" class="w-full flex justify-center h-[92vh]">
      <div class="w-full flex" :class="isRetract ? 'fixed inset-0 flex items-center justify-center' : 'fixed-m'">
        <NewAssistant v-if="newFlag === true" :isPc="true" />
      </div>
    </div>

  </div>

  <!-- 移动 -->
  <div v-if="!isPc">
    <div v-if="!newFlag">
      <div class="w-full m-auto mt-4 h-screen" style="padding-bottom: 19rem; overflow-y: auto; overflow-x: hidden;">
        <div class="text-center">
          <div class="text-[2.4rem] text-white">
            {{ $t('home.aide') }}
          </div>
          <div class="text-[1.9rem] text-white opacity-50">
            {{ currentName }}
          </div>
        </div>

        <div class="w-full relative -mt-36">
          <img src="../assets/images/NewUI/AE_logo.png" class="m-auto" alt="" />
          <!-- <div
            class="absolute w-[13rem] h-[13rem] text-[2.1rem] flex items-center justify-center -top-12 left-[5rem] animate-bubble"
            style="
              background: linear-gradient( 180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 100%);
              border-radius: 50%;
              color: rgba(255, 255, 255, 0.5)
            ">
            {{ $t('home.Rewards') }}
          </div>
          <div
            class="absolute w-[13rem] h-[13rem] text-[2.1rem] flex items-center justify-center top-[12rem] -left-8 animate-bubbleA"
            style="
              background: linear-gradient( 180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 100%);
              border-radius: 50%;
              color: rgba(255, 255, 255, 0.5)
            ">
            {{ $t('home.Train') }}
          </div>
          <div
            class="absolute w-[13rem] h-[13rem] text-[2.1rem] flex items-center justify-center text-center bottom-4 left-[8rem] animate-bubble"
            style="
              background: linear-gradient( 180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 100%);
              border-radius: 50%;
              color: rgba(255, 255, 255, 0.5)
            ">
            {{ $t('home.assist_reply') }}
          </div>
          <div
            class="absolute w-[13rem] h-[13rem] text-[2.1rem] flex items-center justify-center text-center -top-10 right-[5rem] animate-bubbleA"
            style="
              background: linear-gradient( 180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 100%);
              border-radius: 50%;
              color: rgba(255, 255, 255, 0.5);
               /* border: 1px solid transparent;
                border-radius: 50%;
                background-image: 
                  linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05)), 
                  linear-gradient(180deg, rgba(255,255,255,0.3), rgba(255,255,255,0.05));
                background-origin: border-box;
                background-clip: content-box, border-box;
                padding: 1px; */
            ">
            {{ $t('home.Tasks') }}
          </div>
          <div
            class="absolute w-[13rem] h-[13rem] text-[2.1rem] flex items-center justify-center text-center top-[12rem] -right-10 animate-bubble"
            style="
              background: linear-gradient( 180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 100%);
              border-radius: 50%;
              color: rgba(255, 255, 255, 0.5);
            ">
            {{ $t('home.assist_twitter') }}
          </div>
          <div
            class="absolute w-[13rem] h-[13rem] text-[2.1rem] flex items-center justify-center text-center -bottom-0 right-[8rem] animate-bubbleA"
            style="
              background: linear-gradient( 180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 100%);
              border-radius: 50%;
              color: rgba(255, 255, 255, 0.5);
            ">
            {{ $t('home.assist_reply') }}
          </div> -->
        </div>
        <div class="mx-4">
          <div class="w-full -mt-40 relative right-bg-m rounded-2xl">
            <!-- 自动任务 -->
            <div v-show="currentBtn == '1'" class="w-full">
              <div class="h-[42rem] overflow-y-scroll">
                <div class="flex items-start gap-8 mx-8 py-6" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div>
                    <div class="ponit mt-5"></div>
                  </div>
                  <div class="text-[2.1rem] text-white">{{ $t('home.title') }}</div>
                </div>
                <!-- 结合热点自动发推 -->
                <div class="flex justify-between items-center px-8 py-4"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div v-show="currentExpand === '' || currentExpand !== '1'"
                    class="flex items-center gap-6 cursor-pointer" @click="expandClick('1')">
                    <img src="../assets/images/Home/icon_24_post.png" class="w-10" />
                    <div class="text-white text-[1.9rem] opacity-70">{{ $t('home.auto_post') }}</div>
                    <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-5" />
                  </div>
                  <div v-show="currentExpand === '1'" class="flex items-center gap-6 cursor-pointer"
                    @click="putClick('1')">
                    <img src="../assets/images/Home/icon_24_post.png" class="w-10" />
                    <div class="text-white text-[1.9rem] opacity-70">{{ $t('home.auto_post') }}</div>
                    <img src="../assets/images/Assets/icon_8_upwards@2x.png" class="w-5" />
                  </div>
                  <div id="filterY" class="font-PF-m rounded-2xl">
                    <el-switch style="--el-switch-on-color: var(--color-white); --el-switch-off-color: #ccc"
                      v-model="tweetSwitch" />
                  </div>
                </div>
                <div v-show="currentExpand === '1'" style="background: rgba(0,0,0,0.2);">
                  <div class="w-full flex items-center gap-6 text-[1.9rem] px-6 py-4"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <div class="text-white opacity-70">{{ $t('home.post_interval') }}</div>
                    <div class="flex-1 mb-10 mt-2 slider">
                      <el-slider class="slider-mark-color" :min="0.5" :max="144" v-model="runCycle" :marks="steps"
                        @change="tweetChange" />
                    </div>
                    <div
                      class="w-[12rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] pc:px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                      <input ref="inputRef" placeholder="0.5 ~ 144"
                        class="w-[70%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                        v-model="runCycle" />
                      <div class="mobile:text-[1.5rem] opacity-70">
                        {{ $t('home.hour') }}
                      </div>
                    </div>
                  </div>
                  <div class="w-full flex items-center gap-6 text-[1.9rem] px-6 py-4"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <div class="text-white opacity-70">{{ $t('home.post_language') }}</div>
                    <div class="flex-1 flex flex-wrap justify-between">
                      <div v-for="(item, index) in Language"
                        :class="currentLanguage === index ? 'flex-1 timeBtn-sel-m' : 'flex-1 timeBtn-m'"
                        @click="languageClick(item, index)">
                        {{ currentLang === 'en' ? item.content_en : item.content_cn }}
                      </div>
                    </div>
                  </div>
                  <div class="w-full flex items-center gap-6 text-[1.9rem] px-6 py-4"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <div class="text-white opacity-70">{{ $t('home.Tweet_Length') }}</div>
                    <div class="flex-1 flex flex-wrap justify-between">
                      <div v-for="(item, index) in Tweet"
                        :class="currentLength === index ? 'flex-1 timeBtn-sel-m' : 'flex-1 timeBtn-m'"
                        @click="lengthClick(item, index)">
                        {{ currentLang === 'en' ? item.content_en : item.content_cn }}
                      </div>
                    </div>
                  </div>
                </div>


                <!-- 自动回复@我和留言推文 -->
                <div class="flex justify-between items-center px-8 py-4"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div v-show="currentExpand === '' || currentExpand !== '2'"
                    class="flex items-center gap-6 cursor-pointer" @click="expandClick('2')">
                    <img src="../assets/images/Home/icon_24_reply.png" class="w-10" />
                    <div class="text-white text-[1.9rem] opacity-70"
                      :style="{ width: currentLang === 'en' ? '60%' : '' }">
                      {{ $t('home.auto_reply') }}@{{
                        $t('home.auto_replyA')
                      }}</div>
                    <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-5" />
                  </div>
                  <div v-show="currentExpand === '2'" class="flex items-center gap-6 cursor-pointer"
                    @click="putClick('2')">
                    <img src="../assets/images/Home/icon_24_reply.png" class="w-10" />
                    <div class="text-white text-[1.9rem] opacity-70"
                      :style="{ width: currentLang === 'en' ? '60%' : '' }">
                      {{ $t('home.auto_reply') }}@{{
                        $t('home.auto_replyA')
                      }}</div>
                    <img src="../assets/images/Assets/icon_8_upwards@2x.png" class="w-5" />
                  </div>
                  <div id="filterY" class="font-PF-m rounded-2xl">
                    <el-switch style="--el-switch-on-color: var(--color-white); --el-switch-off-color: #ccc"
                      v-model="tweetSwitchA" />
                  </div>
                </div>
                <div v-show="currentExpand === '2'" style="background: rgba(0,0,0,0.2);">
                  <div class="w-full flex items-center gap-6 text-[1.9rem] px-6 py-4"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <div class="text-white opacity-70">{{ $t('home.reply_ceiling') }}</div>
                    <div class="flex-1 px-4 mb-10 mt-2 slider">
                      <el-slider class="slider-mark-color" :max="100" v-model="dayReplyNum" :marks="replySteps"
                        @change="replyNumChange" />
                    </div>
                    <div
                      class="w-[12rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                      <input ref="inputRef" :placeholder="$t('home.limit')"
                        class="w-[80%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                        v-model="dayReplyNum" />
                      <div class="opacity-70">
                        {{ $t('home.replies') }}
                      </div>
                    </div>
                  </div>
                  <div class="w-full flex items-center gap-6 text-[1.9rem] px-6 py-4"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <div class="text-white opacity-70">{{ $t('home.reply_time') }}</div>
                    <div class="flex-1 px-4 mb-10 mt-2 slider">
                      <el-slider class="slider-mark-color" :max="8" v-model="replyTime" :marks="timeSteps"
                        @change="replyTimeChange" />
                    </div>
                    <div
                      class="w-[12rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                      <input ref="inputRef" :placeholder="$t('home.time_placeholder')"
                        class="w-[80%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                        v-model="replyTime" />
                      <div class="opacity-70">
                        {{ $t('home.Minutes') }}
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 自动留言关注者推文 -->
                <div class="flex justify-between items-center px-8 py-4"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div v-show="currentExpand === '' || currentExpand !== '3'"
                    class="flex items-center gap-6 cursor-pointer" @click="expandClick('3')">
                    <img src="../assets/images/Home/icon_24_comment.png" class="w-10" />
                    <div class="text-white text-[1.9rem] opacity-70">{{ $t('home.auto_message') }}</div>
                    <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-5" />
                  </div>
                  <div v-show="currentExpand === '3'" class="flex items-center gap-6 cursor-pointer"
                    @click="putClick('3')">
                    <img src="../assets/images/Home/icon_24_comment.png" class="w-10" />
                    <div class="text-white text-[1.9rem] opacity-70">{{ $t('home.auto_message') }}</div>
                    <img src="../assets/images/Assets/icon_8_upwards@2x.png" class="w-5" />
                  </div>
                  <div id="filterY" class="font-PF-m rounded-2xl">
                    <el-switch style="--el-switch-on-color: var(--color-white); --el-switch-off-color: #ccc"
                      v-model="tweetSwitchB" />
                  </div>
                </div>
                <div v-show="currentExpand === '3'" style="background: rgba(0,0,0,0.2);">
                  <div class="w-full flex items-center gap-6 text-[1.9rem] px-6 py-4"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <div class="text-white opacity-70">{{ $t('home.reply_ceiling') }}</div>
                    <div class="flex-1 px-4 mb-10 mt-2 slider">
                      <el-slider class="slider-mark-color" :max="100" v-model="dayMessageNum" :marks="replySteps"
                        @change="messageNumChange" />
                    </div>
                    <div
                      class="w-[14rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                      <input ref="inputRef" :placeholder="$t('home.limit')"
                        class="w-[70%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                        v-model="dayMessageNum" />
                      <div class="opacity-70">
                        {{ $t('home.comments') }}
                      </div>
                    </div>
                  </div>
                  <div class="w-full flex items-center gap-6 text-[1.9rem] px-6 py-4"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <div class="text-white opacity-70">{{ $t('home.reply_time') }}</div>
                    <div class="flex-1 px-4 mb-10 mt-2 slider">
                      <el-slider class="slider-mark-color" :max="8" v-model="commentTime" :marks="timeSteps"
                        @change="messageTimeChange" />
                    </div>
                    <div
                      class="w-[14rem] h-[5rem] flex items-center justify-between text-[1.9rem] text-[var(--color-white)] px-4 bg-[var(--color-15171C)] rounded-[0.7rem] border border-[#343639]">
                      <input ref="inputRef" :placeholder="$t('home.time_placeholder')"
                        class="w-[80%] border-none outline-none bg-transparent h-full placeholder:text-[var(--color-666666)] text-[1.9rem]"
                        v-model="commentTime" />
                      <div class="opacity-70">
                        {{ $t('home.Minutes') }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex justify-center gap-6 mt-6">
                <div class="w-[16rem] text-white text-[2.1rem] rounded-[4rem] py-4 text-center cursor-pointer"
                  @click="cancelClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.back') }}
                </div>
                <div class="w-[16rem] text-[#020C16] text-[2.1rem] rounded-[4rem] py-4 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(0)">
                  {{ $t('home.save') }}
                </div>
              </div>
            </div>


            <!-- 辅助任务 -->
            <div v-show="currentBtn == '5'" class="w-full">
              <div class="flex items-start gap-8 p-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-4"></div>
                </div>
                <div class="text-[2.3rem] text-white">{{ $t('home.post_title') }}</div>
              </div>
              <div class="flex justify-between items-center px-12 py-14">
                <div class="flex items-center gap-6">
                  <img src="../assets/images/Home/icon_24_post.png" class="w-11" />
                  <div class="text-white text-[1.9rem] opacity-70 mt-1">{{ $t('home.post_tweets') }}</div>
                </div>
              </div>
              <div class="mx-12" style="background: rgba(0, 0, 0, 0.30);">
                <textarea :placeholder="!tweetsInfo ? 'loading...' : $t('home.Please')"
                  class="w-full h-[18rem] px-4 py-4 text-[1.9rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                  v-model="tweetsInfo"
                  style="max-height: 18rem; border: 1px solid rgba(255, 255, 255, 0.30)"></textarea>
              </div>
              <div class="flex justify-center gap-6 mt-10">
                <div class="w-[16rem] text-white text-[2.1rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="border: 1px solid rgba(255,255,255,0.7);" @click="againClick">
                  {{ $t('home.again') }}
                </div>
                <div
                  class="w-[16rem] text-[#020C16] text-[2.1rem] rounded-[4rem] py-6 bg-[#FCDB8D] text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="goTwitter">
                  {{ $t('home.go_x') }}
                </div>
              </div>
            </div>
            <div v-show="currentBtn == '6'" class="w-full">
              <div v-if="!isReply">
                <div class="flex items-start gap-8 p-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div>
                    <div class="ponit mt-5"></div>
                  </div>
                  <div class="text-[2.3rem] text-white">{{ $t('home.reply_title') }} <br />{{ $t('home.reply_titleA')
                    }}@{{ $t('home.reply_titleB') }}</div>
                </div>
                <div class="h-[35rem] overflow-y-scroll">
                  <div class="flex justify-between items-center mx-8 py-7"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" v-for="(item, index) in tweetMessageList">
                    <div class="w-full flex justify-between items-center gap-6" @click="replyClick(item)">
                      <div>
                        <!-- <div class="text-white text-[1.9rem] opacity-70">Yarad2636201发布推文@我</div> -->
                        <div class="text-white text-[1.5rem] opacity-50 mt-2">{{ item?.text }}</div>
                      </div>
                      <div>
                        <div class="w-10">
                          <img src="../assets/images/Home/icon_24_reply@2x.png" />
                        </div>
                        <div class="text-white text-[1.5rem] text-center opacity-50 mt-2">{{
                          daysAgoFromTimestamp(item.created_at)
                          }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="isReply">
                <div class="flex items-start gap-8 mx-12 py-14" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div>
                    <div class="ponit mt-4"></div>
                  </div>
                  <div class="text-[2.3rem] text-white">{{ $t('home.reply_title') }}</div>
                </div>
                <div class="flex justify-between items-center mx-8 py-7 "
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="w-full flex justify-between items-center gap-6">
                    <div>
                      <!-- <div class="text-white text-[2.8rem] opacity-70">Yarad2636201发布推文@我</div> -->
                      <div class="text-white text-[1.5rem] opacity-50 mt-2">{{ currentReplyData.text }}</div>
                    </div>
                  </div>
                </div>
                <div class="flex justify-between items-center px-8 py-7">
                  <div class="flex items-center gap-6">
                    <img src="../assets/images/Home/icon_24_reply.png" class="w-10" />
                    <div class="text-white text-[2.3rem] opacity-70 mt-1">{{ $t('home.reply_tweet') }}</div>
                  </div>
                </div>
                <div class="mx-12" style="background: rgba(0, 0, 0, 0.30);">
                  <textarea :placeholder="!tweetsInfo ? 'Loading...' : $t('home.Please')"
                    class="w-full h-[30rem] px-4 py-4 text-[1.9rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    v-model="tweetsInfo"
                    style="max-height: 30rem; border: 1px solid rgba(255, 255, 255, 0.30)"></textarea>
                </div>

                <div class="flex justify-center gap-6 mt-6 pb-6">
                  <div class="flex items-center gap-2 text-white text-[1.9rem] opacity-70 cursor-pointer"
                    @click="goBack">
                    <img src="../assets/images/Home/icon_left.svg" />
                    {{ $t('home.back') }}
                  </div>
                  <div class="w-[15rem] text-white text-[2.3rem] rounded-[4rem] py-4 text-center cursor-pointer"
                    style="border: 1px solid rgba(255,255,255,0.7);" @click="againClick">
                    {{ $t('home.again') }}
                  </div>
                  <div class="w-[15rem] text-[#020C16] text-[2.3rem] rounded-[4rem] py-4 text-center cursor-pointer"
                    style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="goTwitter('reply')">
                    {{ $t('home.go_x') }}
                  </div>
                </div>
              </div>


            </div>
            <div v-show="currentBtn == '7'" class="w-full">
              <div v-if="!isMessage">
                <div class="flex items-start gap-8 p-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div>
                    <div class="ponit mt-5"></div>
                  </div>
                  <div class="text-[2.3rem] text-white">{{ $t('home.message_title') }} <br />{{
                    $t('home.message_titleA')
                    }}</div>
                </div>
                <div class="flex justify-between items-center mx-8 py-7"
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);" v-for="(item, index) in tweetMessageList">
                  <div class="w-full flex justify-between items-center gap-6" @click="messageClick(item)">
                    <div>
                      <!-- <div class="text-white text-[1.9rem] opacity-70">Yarad2636201发表推文</div> -->
                      <div class="text-white text-[1.5rem] opacity-50 mt-2">{{ item?.text }}</div>
                    </div>
                    <div>
                      <div class="w-10">
                        <img src="../assets/images/Home/icon_24_comment_1.png" />
                      </div>
                      <div class="text-white text-[1.5rem] text-center opacity-50 mt-2">{{
                        daysAgoFromTimestamp(item.created_at)
                        }}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="isMessage">
                <div class="flex items-start gap-8 mx-8 py-7" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div>
                    <div class="ponit mt-4"></div>
                  </div>
                  <div class="text-[2.3rem] text-white">{{ $t('home.message_title') }}</div>
                </div>
                <div class="flex justify-between items-center mx-8 py-7 "
                  style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="w-full flex justify-between items-center gap-6">
                    <div>
                      <!-- <div class="text-white text-[2.8rem] opacity-70">Yarad2636201发布推文@我</div> -->
                      <div class="text-white text-[1.9rem] opacity-50 mt-2">{{ currentMessageData.text }}</div>
                    </div>
                  </div>
                </div>
                <div class="flex justify-between items-center px-8 py-7">
                  <div class="flex items-center gap-6">
                    <img src="../assets/images/Home/icon_24_reply.png" class="w-16" />
                    <div class="text-white text-[2.3rem] opacity-70 mt-1">{{ $t('home.generate') }}</div>
                  </div>
                </div>
                <div class="mx-12" style="background: rgba(0, 0, 0, 0.30);">
                  <textarea :placeholder="!tweetsInfo ? 'Loading...' : $t('home.Please')"
                    class="w-full h-[30rem] px-4 py-4 text-[1.9rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    v-model="tweetsInfo"
                    style="max-height: 30rem; border: 1px solid rgba(255, 255, 255, 0.30)"></textarea>
                </div>
                <div class="flex justify-center gap-6 mt-7 pb-7">
                  <div class="flex items-center gap-2 text-white text-[1.9rem] opacity-70 cursor-pointer"
                    @click="goBack">
                    <img src="../assets/images/Home/icon_left.svg" />
                    {{ $t('home.back') }}
                  </div>
                  <div class="w-[15rem] text-white text-[2.3rem] rounded-[4rem] py-4 text-center cursor-pointer"
                    style="border: 1px solid rgba(255,255,255,0.7);" @click="againClick">
                    {{ $t('home.again') }}
                  </div>
                  <div class="w-[15rem] text-[#020C16] text-[2.3rem] rounded-[4rem] py-4 text-center cursor-pointer"
                    style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);"
                    @click="goTwitter('message')">
                    {{ $t('home.go_x') }}
                  </div>
                </div>
              </div>

            </div>



            <!-- 训练Nold AI -->
            <div v-show="currentBtn == '3' && !templateFlag && !isRadioTemp && !isInputTemp && !isHot" class="w-full">
              <div class=" p-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div class="flex items-start gap-8">
                  <div>
                    <div class="ponit mt-4"></div>
                  </div>
                  <div class="text-[2.3rem] text-white">{{ $t('home.train_title') }}</div>
                </div>

                <div v-if="countdown > 0" class="flex items-center justify-end gap-4 text-white cursor-pointer">
                  <el-tooltip class="item" effect="dark" placement="top" popper-class="w-[30rem] ">
                    <template #content>
                      <div>
                        <p class="text-[2rem] text-[var(--color-white)] mt-2" style="line-height: 1.5">
                          {{ $t('home.again_tip') }}{{ formatCountdown }}
                        </p>
                      </div>
                    </template>
                    <div class="flex items-center text-[2.3rem] gap-4">
                      <img src="../assets/images/NewUI/icon_40_refresh@2x.png" class="w-12" />
                      <div class="opacity-70">{{ $t('home.again') }}</div>
                    </div>
                  </el-tooltip>
                </div>
                <div v-else class="flex items-center gap-4 justify-end text-[2.3rem] text-[#26E5FF] cursor-pointer"
                  @click="againClickA">
                  <img src="../assets/images/NewUI/icon_40_refresh@2x.png" class="w-12" />
                  {{ $t('home.againA') }}
                </div>
              </div>
              <div class="px-6 text-[2.1rem] cursor-pointer">
                <div class="flex justify-between items-center">
                  <div class="flex-1 flex justify-center items-center gap-6 py-12"
                    style="border-right: 1px solid rgba(255,255,255,0.1); border-bottom: 1px solid rgba(255,255,255,0.1);"
                    @click="templateClick(1)">
                    <img src="../assets/images/Home/icon_24_train_1@2x.png" class="w-12" />
                    <div class="text-white opacity-70">{{ $t('home.input_A') }}</div>
                  </div>
                  <div class="flex-1 flex justify-center items-center gap-6 py-12"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" @click="templateClick(2)">
                    <img src="../assets/images/Home/icon_24_train_2@2x.png" class="w-12" />
                    <div class="text-white opacity-70">{{ $t('home.input_B') }}</div>
                  </div>
                </div>
                <div class="flex justify-between items-center">
                  <div class="flex-1 flex justify-center items-center gap-6 py-12"
                    style="border-right: 1px solid rgba(255,255,255,0.1); border-bottom: 1px solid rgba(255,255,255,0.1);"
                    @click="templateClick(3)">
                    <img src="../assets/images/Home/icon_24_train_3@2x.png" class="w-12" />
                    <div class="text-white opacity-70">{{ $t('home.input_C') }}</div>
                  </div>
                  <div class="flex-1 flex justify-center items-center gap-6 py-12"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" @click="templateClick(5)">
                    <img src="../assets/images/Home/icon_24_train_4@2x.png" class="w-12" />
                    <div class="text-white opacity-70">{{ $t('home.input_D') }}</div>
                  </div>
                </div>
                <div class="flex justify-between items-center">
                  <div class="flex-1 flex justify-center items-center gap-6 py-12"
                    style="border-right: 1px solid rgba(255,255,255,0.1);border-bottom: 1px solid rgba(255,255,255,0.1);"
                    @click="templateClick(6)">
                    <img src="../assets/images/Home/icon_24_train_5@2x.png" class="w-12" />
                    <div class="text-white opacity-70">{{ $t('home.input_E') }}</div>
                  </div>
                  <div class="flex-1 flex justify-center items-center gap-6 py-12"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" @click="templateClick(7)">
                    <img src="../assets/images/Home/icon_24_train_6@2x.png" class="w-12" />
                    <div class="text-white opacity-70">{{ $t('home.input_F') }}</div>
                  </div>
                </div>
                <div class="flex justify-between items-center">
                  <div class="flex-1 flex justify-center items-center gap-6 py-12"
                    style="border-right: 1px solid rgba(255,255,255,0.1);border-bottom: 1px solid rgba(255,255,255,0.1);"
                    @click="inputTemplate(2)">
                    <img src="../assets/images/Home/icon_24_train_7@2x.png" class="w-12" />
                    <div class="text-white opacity-70">{{ $t('home.input_G') }}</div>
                  </div>
                  <div class="flex-1 flex justify-center items-center gap-6 py-12"
                    style="border-bottom: 1px solid rgba(255,255,255,0.1);" @click="hotClick">
                    <img src="../assets/images/Home/icon_24_train_8@2x.png" class="w-12" />
                    <div class="text-white opacity-70">{{ $t('home.input_H') }}</div>
                  </div>
                </div>
              </div>
            </div>


            <!-- 多选模版 -->
            <div v-show="currentBtn == '3' && templateFlag && currentTemplate !== 7">
              <div class="flex items-start text-[2.3rem] gap-8 mx-8 py-8"
                style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-4"></div>
                </div>
                <div v-if="currentTemplate == 1" class="text-white">{{ $t('home.modal_A') }}</div>
                <div v-if="currentTemplate == 2" class="text-white">{{ $t('home.modal_B') }}</div>
                <div v-if="currentTemplate == 3" class="text-white">{{ $t('home.modal_C') }}</div>
                <div v-if="currentTemplate == 5" class="text-white">{{ $t('home.modal_D') }}</div>
                <div v-if="currentTemplate == 6" class="text-white">{{ $t('home.modal_E') }}</div>
              </div>
              <div class="flex items-center gap-6 cursor-pointer mx-8 py-8"
                style="border-bottom: 1px solid rgba(255,255,255,0.1);" @click="trainExpandClick">
                <div class="text-white text-[1.9rem] opacity-70">{{ $t('home.text') }}</div>
                <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-5" />
              </div>
              <div v-show="isTrainExpand" class="h-[15rem] overflow-y-auto p-8"
                style="background: rgba(0, 0, 0, 0.20);">
                <div class="flex flex-wrap gap-6">
                  <div v-for="(item, index) in templateData"
                    class="text-white text-[1.9rem] border border-[#343639] rounded-[0.7rem] py-4 px-4"
                    :style="{ background: selectedIndex === index ? '#FCDB8D' : selectedTags.includes(index) ? '#FCDB8D' : '' }"
                    @click="selectTag(item, index)">{{ currentLang === 'zh' ? item['zh-CN']?.label : item?.en?.label
                    }}
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-6 cursor-pointer p-8" @click="trainExpandClick">
                <div class="text-white text-[1.9rem] opacity-70">{{ $t('home.Advance') }}</div>
                <img src="../assets/images/Assets/icon_8_aownwards@2x.png" class="w-6" />
              </div>

              <div v-show="!isTrainExpand" class="h-[17rem] px-8 py-6" style="background: rgba(0, 0, 0, 0.20);">
                <div class="" style="background: rgba(0, 0, 0, 0.30);">
                  <textarea v-if="currentTemplate == 1" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.1rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 11rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="contentTypeShow"></textarea>
                  <textarea v-if="currentTemplate == 2" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.1rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 11rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="structuralModeShow"></textarea>
                  <textarea v-if="currentTemplate == 3" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.1rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 11rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="toneStyleShow"></textarea>
                  <textarea v-if="currentTemplate == 4" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.1rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 11rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="domainKeywords"></textarea>
                  <textarea v-if="currentTemplate == 5" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.1rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 11rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="interactiveModeShow"></textarea>
                  <textarea v-if="currentTemplate == 6" :placeholder="$t('home.Please')"
                    class="w-full px-4 py-4 text-[2.1rem] text-white bg-transparent rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="min-height: 11rem; border: 1px solid rgba(255, 255, 255, 0.30)"
                    v-model="formatPreferenceShow"></textarea>

                </div>
                <div v-if="currentTemplate == 1" class="text-[1.5rem] text-white text-center opacity-50">{{
                  $t('home.notes_A') }}</div>
                <div v-if="currentTemplate == 2" class="text-[1.5rem] text-white text-center opacity-50">{{
                  $t('home.notes_B') }}</div>
                <div v-if="currentTemplate == 3" class="text-[1.5rem] text-white text-center opacity-50">{{
                  $t('home.notes_C') }}</div>
                <div v-if="currentTemplate == 4" class="text-[1.5rem] text-white text-center opacity-50">{{
                  $t('home.notes_D') }}</div>
                <div v-if="currentTemplate == 5" class="text-[1.5rem] text-white text-center opacity-50">{{
                  $t('home.notes_E') }}</div>
                <div v-if="currentTemplate == 6" class="text-[1.5rem] text-white text-center opacity-50">{{
                  $t('home.notes_F') }}</div>
              </div>

              <div class="flex justify-center gap-6 mt-6">
                <div class="w-[16rem] text-white text-[2.1rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  @click="backClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.back') }}
                </div>
                <div class="w-[16rem] text-[#020C16] text-[2.1rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(1)">
                  {{ $t('home.save') }}
                </div>
              </div>
            </div>


            <!-- 设置目的导向 -->
            <div v-show="currentBtn == '3' && templateFlag && currentTemplate === 7">
              <div class="flex items-start gap-8 mx-8 py-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-4"></div>
                </div>
                <div class="text-[2.3rem] text-white">{{ $t('home.modal_F') }}</div>
              </div>
              <div class="flex items-center gap-6 cursor-pointer px-12 mt-8">
                <div class="text-white text-[1.9rem] opacity-70">{{ $t('home.Options') }}</div>
              </div>
              <div class="mx-8 py-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div class="flex flex-wrap gap-6">
                  <div v-for="(item, index) in templateData" class="text-white text-[1.9rem] rounded-[0.7rem] py-4 px-4"
                    :style="{ background: selectedIndex === index ? 'linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)' : selectedTags.includes(index) ? 'linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)' : '', border: '1px solid rgba(255, 255, 255, 0.30)', color: selectedIndex === index ? '#020C16' : selectedTags.includes(index) ? '#020C16' : '' }"
                    @click="selectTag(item, index)">{{ currentLang === 'zh' ? item['zh-CN']?.label : item?.en?.label
                    }}
                  </div>
                </div>
              </div>
              <div v-if="purposeOriented == 'Use the reply to promote your product, service, or brand.'">
                <div class="flex items-center gap-6 cursor-pointer px-8 mt-4">
                  <div class="text-white text-[1.9rem] opacity-70">{{ $t('home.Positioning') }}</div>
                </div>
                <div class="px-8 mt-4">
                  <!-- 目的导向-项目定位 -->
                  <textarea :placeholder="$t('home.Please')"
                    class="w-full h-[12rem] px-4 py-4 text-[1.9rem] text-white rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="max-height: 16rem; border: 1px solid rgba(255, 255, 255, 0.30); background: rgba(0, 0, 0, 0.30);"
                    v-model="positioning"></textarea>
                </div>
                <div class="text-[1.5rem] text-white text-center opacity-50">{{ $t('home.product') }}</div>
              </div>
              <div class="flex justify-center gap-6 mt-8 pb-10">
                <div class="w-[16rem] text-white text-[2.1rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  @click="backClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.back') }}
                </div>
                <div class="w-[16rem] text-[#020C16] text-[2.1rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(1)">
                  {{ $t('home.save') }}
                </div>
              </div>
            </div>


            <!-- 输入模版-输入关键词 -->
            <div v-show="currentBtn == '3' && isInputTemp">
              <div class="flex items-start gap-8 mx-8 py-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-4"></div>
                </div>
                <div class="text-[2.3rem] text-white">{{ $t('home.modal_G') }}</div>
              </div>
              <div class="flex items-center justify-between gap-6 cursor-pointer p-8">
                <div class="text-white text-[1.9rem] opacity-70">{{ $t('home.topic') }}</div>
                <div class="flex items-center  gap-4 cursor-pointer" @click="tweetCheck">
                  <img v-if="!isTweet" src="../assets/images/Home/icon_16_check_n@2x.png" class="w-8 mt-0.5" />
                  <img v-else src="../assets/images/Home/icon_16_check_s@2x.png" class="w-8 mt-0.5" />
                  <div class="text-[1.9rem] text-white">{{ $t('home.AttchToTweet') }}</div>
                </div>
              </div>
              <div class="px-8">
                <div v-for="(item, index) in titleList" class="text-white text-center">
                  <textarea :placeholder="$t('home.Please')"
                    class="w-full h-[18rem] px-4 py-4 text-[1.9rem] text-white rounded-[0.7rem] placeholder:text-[var(--color-666666)]"
                    style="max-height: 18rem; border: 1px solid rgba(255, 255, 255, 0.30); background: rgba(0, 0, 0, 0.30);"
                    v-model="item.model.value"></textarea>
                </div>

              </div>
              <div class="text-[1.5rem] text-white text-center opacity-50 mt-6">{{ $t('home.notes_G') }}</div>

              <div class="flex justify-center gap-6 mt-8">
                <div class="w-[16rem] text-white text-[2.1rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  @click="backClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.back') }}
                </div>
                <div class="w-[16rem] text-[#020C16] text-[2.1rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(1)">
                  {{ $t('home.save') }}
                </div>
              </div>
            </div>


            <!-- 热点模版 -->
            <div v-show="currentBtn == '3' && isHot">
              <div class="flex items-start gap-8 mx-8 py-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-4"></div>
                </div>
                <div class="text-[2.3rem] text-white">{{ $t('home.modal_H') }}</div>
              </div>
              <div class="mx-8 flex justify-center mt-6 m-auto">
                <div v-for="(item, index) in hotTab"
                  :class="currentHot === index ? 'flex-1 timeBtn-sel-m' : 'flex-1 timeBtn-m'"
                  @click="hotTabClick(item, index)">
                  {{ $t(`${item.value}`) }}
                </div>
              </div>
              <div v-if="currentHot === 0">
                <div class="flex justify-center py-10">
                  <img src="../assets/images/Home/icon_hot.png" class="w-[15rem]" />
                </div>
                <div class="w-[80%] text-[1.9rem] text-white text-center opacity-50 m-auto">
                  {{ $t('home.hot_title') }}</div>
              </div>
              <div v-if="currentHot === 1" class="h-[26rem] overflow-y-auto">
                <div class="mx-8 py-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <div class="flex justify-between text-white text-[1.9rem]">
                    <div>{{ $t('home.setUp_hot') }}:</div>
                    <div class="flex items-center gap-2 cursor-pointer" @click="clearClick"><img
                        src="../assets/images/Home/icon_16_clear.svg" class="" />{{ $t('home.claer_hot') }}</div>
                  </div>
                  <textarea :placeholder="$t('home.Please')"
                    class="w-full h-[12rem] px-4 py-4 text-[1.9rem] text-white rounded-[0.7rem] placeholder:text-[var(--color-666666)] mt-6"
                    style="max-height: 12rem; border: 1px solid rgba(255, 255, 255, 0.30); background: rgba(0, 0, 0, 0.30);"
                    v-model="hotTag"></textarea>
                  <div class="flex justify-center text-white text-center text-[1.5rem] opacity-50 mt-4">
                    {{ $t('home.hot_notes') }}
                  </div>
                </div>
                <div class="text-white text-[1.9rem] p-8">
                  <div>{{ $t('home.hot_titleA') }}:</div>
                  <input
                    class="w-full h-[5rem] rounded-[0.7rem] px-4 text-[1.9rem] text-white border border-[#343639] placeholder:text-[var(--color-666666)] mt-4"
                    style="background: rgba(0, 0, 0, 0.30);" type="text" :placeholder="$t('home.hot_placeholder')"
                    v-model="hotValue" />

                  <div class="flex flex-wrap mobile:text-[1.7rem] gap-4 mt-10 overflow-y-scroll"
                    style="max-height: 15rem;">
                    <div v-for="(item, index) in hotData"
                      class="text-white border border-[rgba(255,255,255,0.3)] rounded-[0.7rem] py-4 px-10"
                      :style="{ background: selectedIndex === index ? 'linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)' : selectedTags.includes(index) ? 'linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%)' : '', color: selectedIndex === index ? '#020C16' : selectedTags.includes(index) ? '#020C16' : '' }"
                      @click="hotSelectTag(item, index)">
                      {{ item }}
                    </div>
                  </div>

                  <div class="w-full py-4 border border-[#19DAFE] text-[#26E5FF] rounded-[3rem] text-center mt-8"
                    style="background: rgba(255,255,255,0.2)" @click="hotSearch">
                    <template v-if="isLoading">
                      <span
                        class="animate-spin inline-block mr-2 border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
                      {{ $t('home.Searching') }}
                    </template>
                    <template v-else>
                      {{ $t('home.hot_search') }}
                    </template>
                  </div>
                </div>

              </div>

              <div class="absolute w-full bottom-0 flex bg-transparent justify-center gap-6  py-4">
                <div class="w-[16rem] text-white text-[2.1rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  @click="backClick" style="border: 1px solid rgba(255,255,255,0.7);">
                  {{ $t('home.back') }}
                </div>
                <div class="w-[16rem] text-[#020C16] text-[2.1rem] rounded-[4rem] py-6 text-center cursor-pointer"
                  style="background: linear-gradient( 90deg, #26E5FF 0%, #F1FFFF 100%);" @click="saveClick(0)">
                  {{ $t('home.save') }}
                </div>
              </div>
            </div>


            <!-- 领取奖励 -->
            <div v-show="currentBtn == '4'" class="w-full">
              <div class="flex items-start gap-8 mx-8 py-8" style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                <div>
                  <div class="ponit mt-5"></div>
                </div>
                <div class="text-[2.3rem] text-white">{{ $t('home.rewards') }}</div>
              </div>
              <div class="mx-8 h-[36rem] overflow-y-auto">
                <div v-for="(item, index) in taskData" class="relative mt-8">
                  <img src="../assets/images/Home/card_m@2x.png" class="w-[100%] h-[16rem]" />
                  <div class="absolute top-0 left-0 w-full h-full flex flex-col justify-center px-8">
                    <div class="">
                      <div class="w-full flex flex-col justify-center gap-4">
                        <div class="flex items-center gap-4">
                          <img src="../assets/images/Home/icon_40_gift@2x.png" class="w-[2.5rem]" />
                          <div class="text-[1.9rem] text-white mt-1">
                            <div v-html="currentLang === 'en' ? item.name_en : item.name"></div>
                          </div>
                        </div>
                        <div class="text-[1.5rem] text-white opacity-70">
                          <div v-html="currentLang === 'en' ? item.description_en : item.description"></div>
                        </div>
                      </div>
                      <div class="flex justify-end mt-4">
                        <div v-if="item.status == 0"
                          class="w-[16rem] flex justify-center items-center py-4 bg-[#FCDB8D] text-[#644C15] text-[1.7rem] rounded-[4rem]"
                          @click="submitTask(item)">
                          {{ $t('home.Retweet_Now') }}
                        </div>
                        <div class="flex gap-2" v-if="item.status == 1">
                          <div v-if="item.taskCountdown > 0" class="flex items-center text-[#19A33E] text-[1.3rem]">
                            <img src="../assets/images/Home/icon_20_lasttime.svg" />{{ $t('home.Claim_in') }}: {{
                              getCountdown(item.taskCountdown) }}
                          </div>
                          <div
                            class="w-[12rem] flex justify-center items-center py-4 text-black text-[1.7rem] rounded-[4rem] cursor-pointer"
                            :style="{ background: item.taskCountdown > 0 ? 'rgba(255,255,255,0.5)' : '#fff' }"
                            @click="completeTask(item)">
                            {{ $t('home.Claim_Reward') }}
                          </div>
                        </div>
                        <div v-if="item.status == 2"
                          class="w-[12rem] flex justify-center items-center py-4 text-black text-[1.7rem] rounded-[4rem] cursor-pointer"
                          style="background: rgba(255,255,255,0.5)">
                          {{ $t('home.Claimed') }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>


      </div>

      <!-- 底部菜单 -->
      <div v-show="active !== 2" class="w-full flex justify-between absolute bottom-0 px-10 py-6"
        style="background: #1B2A2D">
        <div class="relative flex flex-col items-center px-4" @click="btnClick('1')">
          <img src="../assets/images/Home/icon_1@2x.png" class="w-11" />
          <img src="../assets/images/NewUI/coming.png" class="absolute -top-10 -right-10" />
          <div class="text-[1.3rem] mt-4"
            :style="{ color: !isOther && currentBtn == '1' ? '#fff' : 'rgba(255, 255, 255, 0.4)' }">
            {{ $t('home.Tasks') }}</div>
        </div>
        <div class="flex flex-col items-center px-4" @click="otherClick">
          <img src="../assets/images/Home/icon_2@2x.png" class="w-11" />
          <div class="text-[1.3rem] mt-4"
            :style="{ color: isOther || currentBtn == '5' || currentBtn == '6' || currentBtn == '7' ? '#fff' : 'rgba(255, 255, 255, 0.4)' }">
            {{ $t('home.assist_task') }}</div>
        </div>
        <div v-if="isOther"
          class="absolute z-[99] w-[15rem] -top-[22rem] left-[12rem] backdrop-blur-lg bg-white/20 rounded-xl text-[2.2rem]">
          <div class="flex items-center gap-3 px-4 py-7 cursor-pointer hover:bg-[rgba(255,255,255,0.1)]"
            @click="btnClick('5')" :style="{ justifyContent: currentLang === 'en' ? 'left' : 'center' }">
            <img src="../assets/images/NewUI/icon_24_post.svg" />
            <div class="text-white opacity-70">{{ $t('home.twitter') }}</div>
          </div>
          <div class="relative flex items-center gap-3 px-4 py-7 cursor-pointer hover:bg-[rgba(255,255,255,0.1)]"
            @click="btnClick('6')" :style="{ justifyContent: currentLang === 'en' ? 'left' : 'center' }">
            <img src="../assets/images/NewUI/icon_24_reply.svg" />
            <img src="../assets/images/NewUI/coming.png" class="w-32 absolute top-0 -right-10" />
            <div class="text-white opacity-70">{{ $t('home.reply') }}</div>
          </div>
          <div class="relative flex items-center gap-3 px-4 py-7 cursor-pointer hover:bg-[rgba(255,255,255,0.1)]"
            @click="btnClick('7')" :style="{ justifyContent: currentLang === 'en' ? 'left' : 'center' }">
            <img src="../assets/images/NewUI/icon_24_comment.svg" />
            <img src="../assets/images/NewUI/coming.png" class="w-32 absolute top-0 -right-10" />
            <div class="text-white opacity-70">{{ $t('home.leave_word') }}</div>
          </div>
        </div>
        <div class="flex flex-col items-center px-4" @click="btnClick('3')">
          <img src="../assets/images/Home/icon_3@2x.png" class="w-11" />
          <div class="text-[1.3rem] mt-4"
            :style="{ color: !isOther && currentBtn == '3' ? '#fff' : 'rgba(255, 255, 255, 0.4)' }">
            {{ $t('home.Train') }}</div>
        </div>
        <div class="relative flex flex-col items-center px-4" @click="btnClick('4')">
          <img src="../assets/images/Home/icon_4@2x.png" class="w-11" />
          <img src="../assets/images/NewUI/coming.png" class="absolute -top-10 -right-10" />
          <div class="text-[1.3rem] mt-4"
            :style="{ color: !isOther && currentBtn == '4' ? '#fff' : 'rgba(255, 255, 255, 0.4)' }">
            {{ $t('home.Rewards') }}</div>
        </div>

      </div>
    </div>
    <NewAssistant v-if="newFlag" :isPc="false" />
  </div>

</template>

<script setup lang="ts">
import { computed, onMounted, ref, defineProps, onUnmounted, watch, nextTick } from "vue";
import { Tab, Tabs } from 'vant';
import Eventbus from "../common/Ts/Eventbus";
import iconSuccess from "@/components/success-icon.vue";
import iconError from "@/components/error-icon.vue";
import { homeAPI, loginAPI } from "@/common/Api";
import NewAssistant from "./NewAssistant.vue"
import dataA from "@/assets/data/dataA.json";
import dataB from "@/assets/data/dataB.json";
import dataC from "@/assets/data/dataC.json";
import dataD from "@/assets/data/dataD.json";
import dataE from "@/assets/data/dataE.json";
import Language from "@/assets/data/language.json";
import Tweet from "@/assets/data/tweet.json";
import Purpose from "@/assets/data/purpose.json";
import { useI18n } from 'vue-i18n'
import isEqual from 'lodash/isEqual';
import type { CSSProperties } from "vue";
const { t, locale } = useI18n();

const inputRef = ref<HTMLInputElement | null>(null)
const props = defineProps({
  isPc: {
    type: Boolean,
    default: false,
  },
  isRetract: {
    type: Boolean,
    default: false,
  },
  isAssistant: {
    type: Boolean,
    default: false,
  }
});
interface Step {
  style: CSSProperties;
  label: string;
}

type Steps = Record<number, Step | string>;
const tweetSlideValue = ref(0); // 推送的slider
const steps = computed((): Steps => {
  return {
    0.5: {
      style: {
        color:
          tweetSlideValue.value > 0
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.7rem",
        marginLeft: "0.75rem",
      },
      label: "0.5h",
    },
    50: {
      style: {
        color:
          tweetSlideValue.value >= 50
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.7rem",
      },
      label: "50h",
    },
    100: {
      style: {
        color:
          tweetSlideValue.value >= 100
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.7rem",
      },
      label: "100h",
    },
    144: {
      style: {
        color:
          tweetSlideValue.value >= 144
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.7rem",
      },
      label: "144h",
    },
  };
});
// 回复上限
const replySteps = computed((): Steps => {
  return {
    0: {
      style: {
        color:
          tweetSlideValue.value >= 0
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
        marginLeft: "0.75rem",
      },
      label: "0",
    },
    25: {
      style: {
        color:
          tweetSlideValue.value >= 25
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
      },
      label: "25",
    },
    50: {
      style: {
        color:
          tweetSlideValue.value >= 50
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
      },
      label: "50",
    },
    75: {
      style: {
        color:
          tweetSlideValue.value >= 75
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
      },
      label: "75",
    },
    100: {
      style: {
        color:
          tweetSlideValue.value >= 100
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
      },
      label: "100",
    },
  };
});
// 时间间隔
const timeSteps = computed((): Steps => {
  return {
    0: {
      style: {
        color:
          tweetSlideValue.value >= 0
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
        marginLeft: "0.75rem",
      },
      label: "0",
    },
    2: {
      style: {
        color:
          tweetSlideValue.value >= 2
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
      },
      label: "2",
    },
    4: {
      style: {
        color:
          tweetSlideValue.value >= 4
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
      },
      label: "4",
    },
    6: {
      style: {
        color:
          tweetSlideValue.value >= 6
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
      },
      label: "6",
    },
    8: {
      style: {
        color:
          tweetSlideValue.value >= 8
            ? "var(--color-white)"
            : "var(--color-666666)",
        fontSize: "1.9rem",
      },
      label: "8",
    },
  };
});
const hotTab = computed(() => [
  {
    id: 1,
    value: 'home.hot_Auto'
  },
  {
    id: 2,
    value: 'home.hot_Manual'
  },
])

// 配置每个 item 的初始角度（deg）与轨道半径（px）
const itemsMenu = ref([
  // { id: '1', label: 'home.Tasks', angle: 0, radius: 220 },
  // { id: '3', label: 'home.Train', angle: 60, radius: 220 },
  // { id: '4', label: 'home.Rewards', angle: 120, radius: 200 },
  // { id: '5', label: 'home.assist_twitter', angle: 180, radius: 220 },
  // { id: '6', label: 'home.assist_reply', angle: 240, radius: 200 },
  // { id: '7', label: 'home.assist_message', angle: 300, radius: 200 }
  { id: '3', label: 'home.Train', angle: 60, radius: 220 },
  { id: '5', label: 'home.assist_twitter', angle: 180, radius: 220 },
])

const drawer = ref(false);
const currentSwitch = ref(0); // 左侧切换
const newFlag = ref(null); // 新建
const myTaskList = ref([]); // 我的任务列表
const taskData = ref([]); // 任务数据
const active = ref(0);
const tweetSwitch = ref(false); // 发推功能开关
const tweetSwitchA = ref(false); // 回复功能开关
const tweetSwitchB = ref(false); // 留言功能开关
const runCycle = ref(); // 自动发推周期
const dayReplyNum = ref(); // 每日回复上限
const dayMessageNum = ref(); // 每日留言上限
const isHot = ref(false); // 热点模版
const hotValue = ref(''); // 热点关键词
const hotData = ref([]); // 热点模版标签数据
const hotTag = ref(''); // 选中热点标签
const currentHotIndex = ref(); // 选中热点标签索引
const replyTime = ref(); // 回复间隔
const commentTime = ref(); // 留言间隔

const isInputTemp = ref(false); // 输入模版弹窗
const currentInput = ref(); // 当前选中输入模版
const isRadioTemp = ref(false); // 单选模版弹窗
const currentRadio = ref(); // 当前选中单选模版
const templateFlag = ref(false); // 模版弹窗
const currentTemplate = ref(null); // 当前选中模版
const templateData = ref([]); // 模版数据
const selectedIndex = ref(null); // 单选
const purposeSelectedIndex = ref(null); // 目的导向单选
const selectedTags = ref([]); // 多选
const twitterId = ref(); // twitter id
const twitterAuthToken = ref(); // twitter token
const constraints = ref(''); // 内容边界

const positioning = ref(''); // 项目定位
const language = ref(); // 语言选择
const languageName = ref(''); // 语言展示
const characterLimit = ref(); // 推文长度
const characterLimitName = ref(''); // 推文长度展示

const contentType = ref([]); // 内容类型
const contentTypeShow = ref([]); // 内容类型页面展示
const structuralMode = ref([]); // 结构模式
const structuralModeShow = ref([]); // 结构模式页面展示
const toneStyle = ref([]); // 语气风格
const toneStyleShow = ref([]); // 语气风格页面展示
const domainKeywords = ref(''); // 领域关键词
const interactiveMode = ref([]); // 互动方式
const interactiveModeShow = ref([]); // 互动方式页面展示
const formatPreference = ref([]); // 格式偏好
const formatPreferenceShow = ref([]); // 格式偏好页面展示
const purposeOriented = ref(''); // 目的导向
const refreshTime = ref(); // 重新生成时间
const isAuthToken = ref(null); // auth_token是否过期，null没过期，json过期了
const hotList = ref([]); // 热点历史选中数据

const editInfo = ref({}); // 编辑内容
const isImage = ref(false);


const isChecked = ref(true); // 是否选中自动追踪热点
const isCheckedA = ref(false); // 是否选中手动设置关联热点
const isExpand = ref(false); // 模版高级设置展开收起
const currentAssistantTemplate = ref({}); // 当前选中的模版
const coin = ref(JSON.parse(localStorage.getItem("userData")!)?.coin || 0);
const currentBtn = ref('5'); // 当前点击的按钮4个
const currentExpand = ref(''); // 当前展开收起
const isTrainExpand = ref(true); // 训练中的展开收起
const isTrainExpandA = ref(false);
const currentHot = ref(0);
const tweetsInfo = ref(''); // 推文信息
const tweetReplyList = ref([]); // 回复list
const isReply = ref(false);
const currentReplyData = ref('');
const tweetMessageList = ref([]); // 留言list
const isMessage = ref(false);
const currentMessageData = ref('');
const currentName = ref(''); // 当前选中的助理名
let arr = []
let arrShow = []

const titleList = computed(() => [
  // {
  //   id: 1,
  //   title: t('home.modal_H'),
  //   placeholder: t('home.notes_H'),
  //   model: positioning
  // },
  {
    id: 2,
    title: t('home.modal_D'),
    placeholder: '',
    model: domainKeywords
  },
])

// 左侧切换
const switchClick = (item, index) => {
  Eventbus.emit('isAssistant')
  console.log(item, 'item')
  newFlag.value = false;
  localStorage.removeItem("newFlag");
  currentSwitch.value = index;
  currentName.value = item.name;
  // 选中的高级模版
  currentAssistantTemplate.value = JSON.parse(localStorage.getItem("templateList")!).filter((i) => i.id === item.tu_id)[0];
  if (!currentAssistantTemplate.value) {
    newFlag.value = true
    setTimeout(() => {
      Eventbus.emit('again', item.id, 4)
    }, 20);
  }

  hotList.value = item.topic ? item.topic?.split(/[;,；，]/) : []
  getValue(item);
  drawer.value = false
  active.value = item.type === 0
}

Eventbus.on('drawer', () => {
  drawer.value = true
})

// 点击4个按钮事件
const btnClick = (value) => {
  console.log(value, 'value')
  if (value !== '3' && value !== '5') {
    return
  }
  currentBtn.value = value;
  isOther.value = false;
  isReply.value = false;
  isMessage.value = false;
  templateFlag.value = false;
  isRadioTemp.value = false;
  isInputTemp.value = false;
  isHot.value = false;
  tweetsInfo.value = '';
  // 发推
  if (value == '5') {
    createUserTwitterArticle('');
  }
  if (value == '6') {
    getUserMentionse()
  }
  if (value == '7') {
    getUserHomeTimeline()
  }
}

// 获取推特提醒-回复
const getUserMentionse = async () => {
  let res = await homeAPI.getUserMentionse({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id,
    // member_id: 9,
    task_ai_id: editInfo.value.id,
  })
  if (res.code === 200) {
    tweetReplyList.value = res.data
  }
}
// 获取推特时间线-留言
const getUserHomeTimeline = async () => {
  let res = await homeAPI.getUserHomeTimeline({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id,
    // member_id: 9,
    task_ai_id: editInfo.value.id,
  })
  if (res.code === 200) {
    tweetMessageList.value = res.data
  }
}

// 生成文章接口
const createUserTwitterArticle = async (data) => {
  let res = await homeAPI.createUserTwitterArticle({
    text: data,
    task_ai_id: editInfo.value.id,
  })
  if (res.code === 200) {
    tweetsInfo.value = res.data
  }
}

const replyClick = (item) => {
  currentReplyData.value = item
  isReply.value = true
  // 生成文章
  createUserTwitterArticle(item);
}

const messageClick = (item) => {
  currentMessageData.value = item
  isMessage.value = true
  // 生成文章
  createUserTwitterArticle(item);

}

const goBack = () => {
  isReply.value = false
  isMessage.value = false
  tweetsInfo.value = ''
}

const isOther = ref(false);
const otherClick = () => {
  isOther.value = true
}

// 展开收起
const expandClick = (value) => {
  currentExpand.value = value
}
const putClick = (value) => {
  if (currentExpand.value === value) {
    currentExpand.value = ''
  }
}

// 训练中的展开收起
const trainExpandClick = () => {
  isTrainExpand.value = !isTrainExpand.value
}
const trainExpandClickA = () => {
  isTrainExpandA.value = !isTrainExpandA.value
}
// 返回
const backClick = () => {
  templateFlag.value = false; // 多选模版
  isInputTemp.value = false; // 输入模版
  isRadioTemp.value = false; // 单选模版
  isHot.value = false; // 热点模版
  currentTemplate.value = null;
  isTrainExpand.value = true;
  hotData.value = []; // 热点标签清空
}

const hotTabClick = (item, index) => {
  currentHot.value = index
}


// 赋值
const getValue = (item) => {
  console.log(item, 'itemitemitemitemitemitem')
  // isAuthToken.value = item.error_content
  // if (isAuthToken.value !== null) {
  //   ElMessage({
  //     customClass: "custom-error-message",
  //     message: t('home.token_error'),
  //     icon: iconError,
  //     type: "error",
  //     showClose: true,
  //   });
  // }
  // 任务奖励列表数据
  getTaskList(item.id);
  // 助理
  editInfo.value = item;
  editInfo.value.task_id = item.id
  twitterId.value = item.twitter_id; // twitter id
  twitterAuthToken.value = item.error_content === null ? item.twitter_auth_token : ''; // twitter token
  tweetSwitch.value = item.send_status == '1' ? true : false; // 发推状态
  tweetSwitchA.value = item.reply_status == '1' ? true : false; // 回复状态
  tweetSwitchB.value = item.comment_status == '1' ? true : false; // 留言状态
  runCycle.value = item.run_cycle; // 自动发推周期
  dayReplyNum.value = item.day_limit_num_reply; // 每日回复上限
  dayMessageNum.value = item.day_limit_num_comment; // 每日留言上限
  hotTag.value = item.topic?.replaceAll(',', ';') || ''; // 热点标签
  if (item.topic !== '') {
    currentHot.value = 1
  } else {
    currentHot.value = 0
  }
  replyTime.value = (item.reply_time / 60) || ''; // 回复间隔
  commentTime.value = (item.comment_time / 60) || ''; // 留言间隔
  languageName.value = currentAssistantTemplate.value.content?.language; // 选择语言
  currentLanguage.value = languageName.value === '繁體' ? 1 : languageName.value === '简体' ? 2 : languageName.value === 'Japanese' ? 3 : languageName.value === 'Korean' ? 4 : 0
  // const newArr = Language.filter((i) => i.id == currentAssistantTemplate.value.content?.language)[0] || [];
  // // 选择语言
  // if (currentLang.value === 'en') {
  //   languageName.value = newArr.content_en
  // } else {
  //   languageName.value = newArr.content_cn
  // }
  characterLimitName.value = currentAssistantTemplate.value.content?.character_limit; // 推文长度
  // const newArrA = Tweet.filter((i) => i.id == currentAssistantTemplate.value.content?.character_limit)[0] || [];
  // // 推文长度
  // if (currentLang.value === 'en') {
  //   characterLimitName.value = newArrA.content_en
  // } else {
  //   characterLimitName.value = newArrA.content_cn
  // }


  // 高级
  contentType.value = currentAssistantTemplate.value?.content?.content_type?.join(';'); // 内容类型
  contentTypeShow.value = currentAssistantTemplate.value?.content?.content_type?.join(';'); // 内容类型
  structuralMode.value = currentAssistantTemplate.value?.content?.structure?.join(';'); // 结构模式
  structuralModeShow.value = currentAssistantTemplate.value?.content?.structure?.join(';'); // 结构模式
  toneStyle.value = currentAssistantTemplate.value?.content?.tone?.join(';'); // 语气风格
  toneStyleShow.value = currentAssistantTemplate.value?.content?.tone?.join(';'); // 语气风格
  domainKeywords.value = currentAssistantTemplate.value?.content?.topic_focus.join(';');; // {{ $t('home.input_G') }}
  interactiveMode.value = currentAssistantTemplate.value?.content?.engagement?.join(';'); // 互动方式
  interactiveModeShow.value = currentAssistantTemplate.value?.content?.engagement?.join(';'); // 互动方式
  formatPreference.value = currentAssistantTemplate.value?.content?.formatting?.join(';'); // 格式偏好
  formatPreferenceShow.value = currentAssistantTemplate.value?.content?.formatting?.join(';'); // 格式偏好
  purposeOriented.value = currentAssistantTemplate.value?.content?.main_intent?.join(';'); // 目的导向
  purposeSelectedIndex.value = currentAssistantTemplate.value?.content?.main_intent.join(';') === 'Use the reply to promote your product, service, or brand.' ? 0 : currentAssistantTemplate.value?.content?.main_intent.join(';') === 'Encourage replies, likes, or retweets from others.' ? 1 : currentAssistantTemplate.value?.content?.main_intent.join(';') === 'Clearly state your viewpoint or attitude on the topic.' ? 2 : 3
  positioning.value = currentAssistantTemplate.value?.content?.project_positioning; // 项目定位
  isTweet.value = currentAssistantTemplate.value?.is_talk === 1 ? true : false;

  startCountdown(refreshTime.value);
}

const isNewTag = ref(false);
// 新建
const newClick = () => {
  Eventbus.emit('isAssistant')
  newFlag.value = true
  localStorage.setItem('newFlag', newFlag.value);
  editInfo.value = {}
  drawer.value = false;
  // Eventbus.emit('newCreate')
}

const tabChange = (e) => {
  active.value = e
}
// 发推slider
const tweetChange = (e) => {
  runCycle.value = e;
}
// 回复数量上限slider
const replyNumChange = (e) => {
  dayReplyNum.value = e
}
// 回复时间间隔slider
const replyTimeChange = (e) => {
  replyTime.value = e
}
// 留言数量上限slider
const messageNumChange = (e) => {
  dayMessageNum.value = e
}
// 留言时间间隔slider
const messageTimeChange = (e) => {
  commentTime.value = e
}

// 推文语言选择
const currentLanguage = ref(0);
const languageClick = (item, index) => {
  console.log(item, 'item------')
  currentLanguage.value = index;
  languageName.value = item.content_en;
  console.log(languageName.value, 'languageName.value')
  // if (currentLang.value === 'en') {
  //   languageName.value = item.content_en
  // } else {
  //   languageName.value = item.content_cn
  // }
}
// 推文长度选择
const currentLength = ref(0);
const lengthClick = (item, index) => {
  currentLength.value = index;
  if (currentLang.value === 'en') {
    characterLimitName.value = item.content_en
  } else {
    characterLimitName.value = item.content_cn
  }
}


const planId = ref();
const currentDay = ref(0);
const timeClick = (item, index) => {
  currentDay.value = index
  planId.value = item
}

// 自动追踪热点
const check = () => {
  isChecked.value = true
  isCheckedA.value = false
}
// 手动设置关联热点
const checkA = () => {
  isCheckedA.value = true
  isChecked.value = false
}
// 热点模版
const hotClick = () => {
  if (isFromSelect.value) return // ⛔ 如果是刚关闭，不允许立刻打开
  isHot.value = true
  arr = [];
  selectedIndex.value = null;
  selectedTags.value = [];
  hotData.value = [];
  hotValue.value = ''
}
const isLoading = ref(false)
const hotSearch = async () => {
  if (isLoading.value) return
  isLoading.value = true
  let res = await homeAPI.getHotList({
    keywords: hotValue.value
  })
  if (res.code === 200) {
    isLoading.value = false
    hotData.value = res.data
  }
}
// 热点选择
const hotSelectTag = (item, index) => {
  // hotList.value = hotTag.value.split(';')
  const selectedIndex = selectedTags.value.indexOf(index);
  if (selectedIndex === -1) {
    selectedTags.value.push(index);
    arr.push(item);
    hotList.value.push(item);
    hotTag.value = hotList.value.join(';');
  } else {
    selectedTags.value.splice(selectedIndex, 1);
    arr.splice(selectedIndex, 1);

    const hotListIndex = hotList.value.indexOf(item);
    if (hotListIndex !== -1) {
      hotList.value.splice(hotListIndex, 1);
      hotTag.value = hotList.value.join(';');
    }
  }
}

// 清空热点数据
const clearClick = () => {
  hotList.value = [];
  hotTag.value = '';
}

// 输入模版
const inputTemplate = (type) => {
  isInputTemp.value = true
  currentInput.value = type
}


// 模版
const templateClick = (type) => {
  if (isFromSelect.value) return // ⛔ 如果是刚关闭，不允许立刻打开
  arr = []
  arrShow = []
  ids = []
  selectedIndex.value = null;
  selectedTags.value = []
  templateFlag.value = true;
  templateData.value = [];
  currentTemplate.value = type;
  if (type === 1) {
    templateData.value = dataA.content_type;
  } else if (type === 2) {
    templateData.value = dataB.structure_pattern;
  } else if (type === 3) {
    templateData.value = dataC.Tone;
  } else if (type === 4) {

  } else if (type === 5) {
    templateData.value = dataD.topic_focus;
  } else if (type === 6) {
    templateData.value = dataE.formatting;
  } else if (type === 7) {
    templateData.value = Purpose;
  }
}

let ids = [];
const selectTag = (item, index) => {
  if (currentTemplate.value == 1) {
    // 内容类型选择
    const selectedIndex = selectedTags.value.indexOf(index);
    if (selectedIndex === -1) {
      selectedTags.value.push(index);
      arr.push(item.en.description);
      contentType.value = arr.join(';');
      // 选中切换中英文
      if (currentLang.value === 'en') {
        arrShow.push(item.en.description);
      } else {
        arrShow.push(item['zh-CN'].description);
      }
      contentTypeShow.value = arrShow.join(';');
    } else {
      selectedTags.value.splice(selectedIndex, 1);
      arr.splice(selectedIndex, 1);
      contentType.value = arr.join(';');

      arrShow.splice(selectedIndex, 1);
      contentTypeShow.value = arrShow.join(';');
    }
  } else if (currentTemplate.value == 2) {
    // 结构模式选择
    const selectedIndex = selectedTags.value.indexOf(index);
    if (selectedIndex === -1) {
      selectedTags.value.push(index);
      arr.push(item.en.description);
      structuralMode.value = arr.join(';');
      // 选中切换中英文
      if (currentLang.value === 'en') {
        arrShow.push(item.en.description);
      } else {
        arrShow.push(item['zh-CN'].description);
      }
      structuralModeShow.value = arrShow.join(';');
    } else {
      selectedTags.value.splice(selectedIndex, 1);
      arr.splice(selectedIndex, 1);
      structuralMode.value = arr.join(';');

      arrShow.splice(selectedIndex, 1);
      structuralModeShow.value = arrShow.join(';');
    }
  } else if (currentTemplate.value == 3) {
    // 语气风格选择
    const selectedIndex = selectedTags.value.indexOf(index);
    if (selectedIndex === -1) {
      selectedTags.value.push(index);
      arr.push(item.en.description);
      toneStyle.value = arr.join(';');

      // 选中切换中英文
      if (currentLang.value === 'en') {
        arrShow.push(item.en.description);
      } else {
        arrShow.push(item['zh-CN'].description);
      }
      toneStyleShow.value = arrShow.join(';');
    } else {
      selectedTags.value.splice(selectedIndex, 1);
      arr.splice(selectedIndex, 1);
      toneStyle.value = arr.join(';');

      arrShow.splice(selectedIndex, 1);
      toneStyleShow.value = arrShow.join(';');
    }
  } else if (currentTemplate.value == 4) {
    // 领域关键词选择

  } else if (currentTemplate.value == 5) {
    // 互动方式选择
    const selectedIndex = selectedTags.value.indexOf(index);
    if (selectedIndex === -1) {
      selectedTags.value.push(index);
      arr.push(item.en.description);
      interactiveMode.value = arr.join(';');

      // 选中切换中英文
      if (currentLang.value === 'en') {
        arrShow.push(item.en.description);
      } else {
        arrShow.push(item['zh-CN'].description);
      }
      interactiveModeShow.value = arrShow.join(';');

    } else {
      selectedTags.value.splice(selectedIndex, 1);
      arr.splice(selectedIndex, 1);
      interactiveMode.value = arr.join(';');

      arrShow.splice(selectedIndex, 1);
      interactiveModeShow.value = arrShow.join(';');
    }
  } else if (currentTemplate.value == 6) {
    // 格式偏好选择
    const selectedIndex = selectedTags.value.indexOf(index);
    if (selectedIndex === -1) {
      selectedTags.value.push(index);
      arr.push(item.en.description);
      formatPreference.value = arr.join(';');

      // 选中切换中英文
      if (currentLang.value === 'en') {
        arrShow.push(item.en.description);
      } else {
        arrShow.push(item['zh-CN'].description);
      }
      formatPreferenceShow.value = arrShow.join(';');
    } else {
      selectedTags.value.splice(selectedIndex, 1);
      arr.splice(selectedIndex, 1);
      formatPreference.value = arr.join(';');

      arrShow.splice(selectedIndex, 1);
      formatPreferenceShow.value = arrShow.join(';');
    }
  } else if (currentTemplate.value == 7) {
    // 目的导向选择
    purposeSelectedIndex.value = purposeSelectedIndex.value === index ? null : index;
    purposeOriented.value = item.en.description
  } else if (currentRadio.value == 8) {
    // 语言选择
    // selectedIndex.value = selectedIndex.value === index ? null : index;
    // language.value = item;
    // if (currentLang.value === 'en') {
    //   languageName.value = item.content_en
    // } else {
    //   languageName.value = item.content_cn
    // }
  } else if (currentRadio.value == 9) {
    // 推文长度
    selectedIndex.value = selectedIndex.value === index ? null : index;
    characterLimit.value = item
    if (currentLang.value === 'en') {
      characterLimitName.value = item.content_en
    } else {
      characterLimitName.value = item.content_cn
    }
  }
}
const isFromSelect = ref(false)

const isTweet = ref(false);
// 附到推文
const tweetCheck = () => {
  isTweet.value = !isTweet.value
}

// 自动从 Show → 英文值
const mapToEnglish = (showStr: string, sourceData: any[]) => {
  const showArr = showStr.split(/[;；]/).map(s => s.trim()).filter(Boolean);
  const result: string[] = [];
  showArr.forEach(show => {
    const match = sourceData.find(i =>
      i['zh-CN']?.description === show ||
      i['zh-CN']?.label === show ||
      i.en?.description === show ||
      i.en?.label === show
    );
    if (match) result.push(match.en.description);
    else result.push(show); // 保底：用户自定义输入未匹配，也保留
  });
  return result;
};

const cancelClick = () => {
  getValue(myTaskList.value[currentSwitch.value]);
}

const isSaving = ref(false)
// 保存
const saveClick = async (flag) => {
  if (isSaving.value) return // 防连点
  isSaving.value = true
  try {
    // 任务数据
    const taskParams = {
      ...editInfo.value,
      task_id: editInfo.value.id,
      twitter_id: twitterId.value, //推特id
      twitter_auth_token: twitterAuthToken.value, // 推特auth_token
      send_status: tweetSwitch.value ? 1 : 0, // 发推状态
      reply_status: tweetSwitchA.value ? 1 : 0, // 回复状态
      comment_status: tweetSwitchB.value ? 1 : 0, // 留言状态
      run_cycle: runCycle.value,// 运行周期
      day_limit_num_reply: dayReplyNum.value,// 每日限制次数-回复
      reply_time: Number(replyTime.value) * 60,
      day_limit_num_comment: dayMessageNum.value, // 每日限制次数-留言
      comment_time: Number(commentTime.value) * 60,
      topic: currentHot.value === 1 ? hotTag.value.replaceAll(/[；;]/g, ',') : '', // 热点标签
      language: languageName.value,
      ...(characterLimit.value && { character_limit: characterLimitName.value })
    }

    let res = null;
    if (flag === 0) {
      // if (twitterAuthToken.value !== '') {
      res = await homeAPI.updateTaskParams(taskParams);
      if ((res.code === 200)) {
        ElMessage({
          customClass: "custom-success-message",
          message: t('home.success'),
          icon: iconSuccess,
          type: "success",
          showClose: true,
        });
        // 更新缓存
        const localTemplates = JSON.parse(localStorage.getItem("templateList") || '[]');
        const updatedList = localTemplates.map(item => {
          if (item.id === editInfo.value.tu_id) {
            item.content.language = languageName.value
            item.content.character_limit = characterLimitName.value
          }
          return item
        });
        localStorage.setItem("templateList", JSON.stringify(updatedList));
        getMyTaskList()
      } else {
        ElMessage({
          customClass: "custom-error-message",
          message: t('home.fail'),
          icon: iconError,
          type: "error",
          showClose: true,
        });
      }
      // } else {
      //   ElMessage({
      //     customClass: "custom-error-message",
      //     message: t('home.token_tip'),
      //     icon: iconError,
      //     type: "error",
      //     showClose: true,
      //   });
      // }

    }


    // 模版数据
    const templateParams = {
      member_id: JSON.parse(localStorage.getItem("userInfo")!).id, //用户id
      user_template_id: currentAssistantTemplate.value.id, // 模版id
      // content_type: contentType.value.split(/[;；]/).map(item => item.trim()).filter(Boolean), // 内容类型
      // structure: structuralMode.value.split(/[;；]/).map(item => item.trim()).filter(Boolean), // 结构模式
      // tone: toneStyle.value.split(/[;；]/).map(item => item.trim()).filter(Boolean), // 语气风格
      // engagement: interactiveMode.value.split(/[;；]/).map(item => item.trim()).filter(Boolean), // 互动方式
      // formatting: formatPreference.value.split(/[;；]/).map(item => item.trim()).filter(Boolean), // 格式偏好
      content_type: mapToEnglish(contentTypeShow.value, dataA.content_type), // 内容类型
      structure: mapToEnglish(structuralModeShow.value, dataB.structure_pattern), // 结构模式
      tone: mapToEnglish(toneStyleShow.value, dataC.Tone), // 语气风格
      engagement: mapToEnglish(interactiveModeShow.value, dataD.topic_focus), // 互动方式
      formatting: mapToEnglish(formatPreferenceShow.value, dataE.formatting), // 格式偏好
      topic_focus: domainKeywords.value.split(/[;；]/).map(item => item.trim()).filter(Boolean), // {{ $t('home.input_G') }}
      main_intent: purposeOriented.value.split(/[;；]/).map(item => item.trim()).filter(Boolean), // 目的向导（单选）
      project_positioning: purposeOriented.value == 'Use the reply to promote your product, service, or brand.' ? positioning.value : '',
      is_talk: isTweet.value ? 1 : 0,
    }
    // 如果值相等，则删除对应字段
    if (constraints.value === currentAssistantTemplate.value?.content?.constraints) {
      delete templateParams.constraints;
    }
    if (flag === 1) {
      // 修改模版接口
      let resA = await homeAPI.saveUserTemplate(templateParams);
      if ((resA.code === 200 || resA.code === 221)) {
        ElMessage({
          customClass: "custom-success-message",
          message: t('home.success'),
          icon: iconSuccess,
          type: "success",
          showClose: true,
        });
        getUserTemplateList()
        // setTimeout(() => {
        //   getMyTaskList()
        // }, 20);
      } else {
        ElMessage({
          customClass: "custom-error-message",
          message: t('home.fail'),
          icon: iconError,
          type: "error",
          showClose: true,
        });
      }
    }

  } catch (e) {
    console.error(e)
  } finally {
    // 防连点延迟恢复（可根据接口响应速度微调）
    setTimeout(() => {
      isSaving.value = false
    }, 1000)
  }
}

const day_tweet_limit = ref('');
const tweet_deduct = ref('');
// 我的任务列表
const getMyTaskList = async () => {
  let res = await homeAPI.getMyTaskList({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id, //用户id
    // member_id: 9,
  });
  if (res.code === 200) {
    myTaskList.value = res.data || [];
    localStorage.setItem("myTaskList", JSON.stringify(res.data || []));
    if (myTaskList.value.length > 0) {
      newFlag.value = false
      setTimeout(() => {
        currentName.value = res.data[0].name;
        currentAssistantTemplate.value = JSON.parse(localStorage.getItem("templateList")!).filter((i, index) => i.id === myTaskList.value[currentSwitch.value].tu_id)[0];
        if (!currentAssistantTemplate.value) {
          newFlag.value = true
          setTimeout(() => {
            Eventbus.emit('again', res.data[0].id, 4)
          }, 20);
        }

        refreshTime.value = currentAssistantTemplate.value?.refresh_time || '';
        hotList.value = myTaskList.value[currentSwitch.value]?.topic ? myTaskList.value[currentSwitch.value]?.topic?.split(/[;,；，]/) : []
        if (hotList.value.length > 0) {
          hotTag.value = hotList.value.join(';');
        }
        day_tweet_limit.value = JSON.parse(localStorage.getItem("userData")!).content.filter((i, index) => i.name_en === 'day_tweet_limit')[0]?.content;
        tweet_deduct.value = JSON.parse(localStorage.getItem("userData")!).content.filter((i, index) => i.name_en === 'tweet_deduct')[0]?.content;
        // startCountdown(refreshTime.value);
        // 左侧名字
        // myTaskList.value.map((item) => {
        //   item.userName = JSON.parse(localStorage.getItem("templateList")!).filter((i) => i.id === item.tu_id)[0]?.content?.username
        // })
        setTimeout(() => {
          getValue(myTaskList.value[currentSwitch.value]);
        }, 20);
      }, 20);
    } else {
      newFlag.value = true
    }
  }
}

// 模仿模版列表接口
const getUserTemplateList = async () => {
  let res = await homeAPI.getUserTemplateList({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id, //用户id
    // member_id: 9
  });
  if (res.code === 200) {
    localStorage.setItem("templateList", JSON.stringify(res.data));
  }
}


const tempInfo = ref([]); // 语气模版
const tempInfoA = ref([]); // 句式模版
const tempInfoB = ref([]); // 表情模版
const tempInfoC = ref([]); // 情绪模版
const tempInfoD = ref([]); // 语言模版
const tempInfoE = ref([]); // 字数模版

// 模版接口数据
const getTemp = async () => {
  let res = await homeAPI.getTemplateData({
    type: 0
  });
  if (res.code === 200) {
    tempInfo.value = res.data.filter((ele) => ele.type === 1);
    tempInfoA.value = res.data.filter((ele) => ele.type === 2);
    tempInfoB.value = res.data.filter((ele) => ele.type === 3);
    tempInfoC.value = res.data.filter((ele) => ele.type === 4);
    tempInfoD.value = res.data.filter((ele) => ele.type === 5);
    tempInfoE.value = res.data.filter((ele) => ele.type === 6);
  }
}

// 重新生成推文
const againClick = () => {
  createUserTwitterArticle('')
  // newFlag.value = true
  // setTimeout(() => {
  //   Eventbus.emit('again', editInfo.value.id)
  // }, 20);
}

// 重新生成模版
const againClickA = () => {
  newFlag.value = true
  setTimeout(() => {
    Eventbus.emit('again', editInfo.value.id, 3)
  }, 20);
}

const currentLang = ref(localStorage.getItem("locale") || 'en');
Eventbus.on('setLocale', (data) => {
  currentLang.value = data
})

// 剩余时间
function getTimeLeft(futureTimestamp: number): string {
  const now = Math.floor(Date.now() / 1000); // 当前时间（秒）
  let diff = futureTimestamp - now;
  if (diff <= 0) return '0';

  const days = Math.floor(diff / (24 * 3600))
  const hours = Math.floor((diff % (24 * 3600)) / 3600)
  const minutes = Math.floor((diff % 3600) / 60)

  const parts = [];
  if (days) parts.push(`${days}d`);
  if (hours) parts.push(`${hours}h`);
  if (minutes) parts.push(`${minutes}m`);

  return parts.join(' : ');
}

const handleInputLimit = (e: Event) => {
  const input = e.target as HTMLInputElement
  let val = parseInt(input.value)
  if (isNaN(val)) {
    dayReplyNum.value = null
    return
  }
  // 限制最大 100
  if (val > 100) {
    input.value = '100'
    dayReplyNum.value = 100
  } else if (val < 0) {
    input.value = '0'
    dayReplyNum.value = 0
  } else {
    dayReplyNum.value = val
  }
}

const handleInputLimitA = (e: Event) => {
  const input = e.target as HTMLInputElement
  let val = parseInt(input.value)
  if (isNaN(val)) {
    dayMessageNum.value = null
    return
  }
  // 限制最大 100
  if (val > 100) {
    input.value = '100'
    dayMessageNum.value = 100
  } else if (val < 0) {
    input.value = '0'
    dayMessageNum.value = 0
  } else {
    dayMessageNum.value = val
  }
}

const countdown = ref(0);
const timerRef = ref<NodeJS.Timeout | null>(null);

const formatCountdown = computed(() => {
  const minutes = Math.floor(countdown.value / 60)
  const seconds = countdown.value % 60
  return `${minutes}m:${seconds}s`
})

// 启动倒计时方法
const startCountdown = (refreshTime: number) => {
  const now = Math.floor(Date.now() / 1000)
  const diff = refreshTime - now
  countdown.value = diff > 0 ? diff : 0
  if (timerRef.value) clearInterval(timerRef.value)

  if (countdown.value > 0) {
    timerRef.value = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timerRef.value!)
        timerRef.value = null
      }
    }, 1000)
  }
}

const openUrl = (url) => {
  window.open(url)
}


// 任务列表
const getTaskList = async (id) => {
  let res = await homeAPI.getTaskList({
    member_id: JSON.parse(localStorage.getItem("userInfo")!).id, //用户id
    // member_id: 9,
    ai_task_id: id,
  })
  if (res.code === 200) {
    const now = Math.floor(Date.now() / 1000);
    // taskData.value = res.data
    taskData.value = res.data.map((item) => {
      const endTime = item.created_at + item.check_time;
      const remaining = endTime - now;
      return {
        ...item,
        taskCountdown: remaining > 0 ? remaining : 0,
      };
    });
    startCountdowns();

  }
}

// 提交任务
const submitTask = async (item) => {
  if (editInfo.value.error_content === null) {
    let res = await homeAPI.submitTask({
      member_id: JSON.parse(localStorage.getItem("userInfo")!).id, //用户id
      ai_task_id: item.ai_task_id,
      task_id: item.id,
    })
    if (res.code === 200) {
      getTaskList(item.ai_task_id);
    }
  } else {
    ElMessage({
      customClass: "custom-error-message",
      message: t('home.token_error'),
      icon: iconError,
      type: "error",
      showClose: true,
    });
  }

}

// 领取奖励
const completeTask = async (item) => {
  if (item.taskCountdown === 0) {
    let res = await homeAPI.completeTask({
      member_id: JSON.parse(localStorage.getItem("userInfo")!).id, //用户id
      ai_task_id: item.ai_task_id,
      task_id: item.id
    })
    if (res.code === 200) {
      getTaskList(item.ai_task_id);
      Eventbus.emit('updateUser');
      ElMessage({
        customClass: "custom-success-message",
        message: t('home.Claim_successful'),
        icon: iconSuccess,
        type: "success",
        showClose: true,
      });
    }
  }

}


const goTwitter = (type) => {
  if (type === 'reply') {
    window.open(`https://twitter.com/intent/tweet?in_reply_to=${currentReplyData.value.id}&text=${tweetsInfo.value}`)
  } else if (type === 'message') {
    window.open(`https://twitter.com/intent/tweet?in_reply_to=${currentReplyData.value.id}&text=${tweetsInfo.value}`)
  } else {
    window.open(`https://x.com/intent/post?text=${tweetsInfo.value}`)

  }
}

const getCountdown = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const min = Math.floor((seconds % 3600) / 60);
  const sec = seconds % 60;
  return `${hours > 0 ? hours + ':' : ''}${min}:${sec < 10 ? '0' : ''}${sec}`;
};

let intervalTimer: any = null;

const startCountdowns = () => {
  if (intervalTimer) clearInterval(intervalTimer);

  intervalTimer = setInterval(() => {
    taskData.value.forEach((item) => {
      if (item.taskCountdown && item.taskCountdown > 0) {
        item.taskCountdown--;
      }
    });
  }, 1000);
};

function daysAgoFromTimestamp(timestamp) {
  if (timestamp == '' || timestamp == null) {
    return ''
  }
  const timestampMs = new Date(timestamp).getTime()
  const now = new Date();
  const nowTimestamp = now.getTime();
  const diff = nowTimestamp - timestampMs;
  const minutes = Math.floor(diff / (1000 * 60)); // 分钟
  const hours = Math.floor(diff / (1000 * 60 * 60)); // 小时
  const days = Math.floor(diff / (1000 * 60 * 60 * 24)); // 天
  if (minutes < 60) {
    return `${minutes}m`
  } else if (hours < 24) {
    return `${hours}h`
  } else {
    return `${days}d`
  }
}


const guideClick = () => {
  Eventbus.emit('guide')
}

Eventbus.on('new', () => {
  newClick()
})

Eventbus.on('isImage', (data) => {
  isImage.value = true
})
// 新建成功
Eventbus.on('newSuccess', () => {
  getMyTaskList();
  isNewTag.value = true
})

const popupRef = ref(null);
// 监听全局点击事件
const handleOutsideClick = (event) => {
  const popup = popupRef.value;
  if (popup && !popup.contains(event.target)) {
    Eventbus.emit('isAssistant'); // 触发事件，关闭助手
  }
};


const rotationSpeed = 0.02 // 每帧角度增量（单位：度）
let animationFrameId

const animateOrbit = () => {
  itemsMenu.value.forEach(item => {
    item.angle = (item.angle + rotationSpeed) % 360
    item._angle = item.angle // 用于内部旋转抵消
  })

  animationFrameId = requestAnimationFrame(animateOrbit)
}

const getItemStyle = item => {
  return {
    transform: `rotate(${item.angle}deg) translateX(${item.radius}px)`,
    transformOrigin: 'center',
  }
}


onMounted(async () => {
  createUserTwitterArticle('');
  document.addEventListener('click', handleOutsideClick);
  if (localStorage.getItem('newFlag')) {
    newFlag.value = true
    myTaskList.value = JSON.parse(localStorage.getItem("myTaskList")!)
  } else {
    getMyTaskList();
    getTemp();
  }
  animateOrbit()
  // 获取url中的参数
  const urlParams = new URLSearchParams(window.location.search);
  const hasState = urlParams.has('params');
  if (hasState) {
    const code = urlParams.get('params');
    btnClick(code);
  } else {
    console.log('state');
  }
  // getUserTemplateList();
  // 充值计划
  // getPlans();
});

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick);
});


</script>



<style scoped>
.btn {
  border: 1px solid rgba(255, 255, 255, 0.4);
  padding: 4px;
  border-radius: 6px;
}

.btn-sel {
  background: #fff;
  padding: 5px;
  border-radius: 6px;
}

.timeBtn {
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  font-size: 2.2rem;
}

.timeBtn-sel {
  cursor: pointer;
  padding: 7px 13px;
  border-radius: 4px;
  background: linear-gradient(90deg, #26E5FF 0%, #F1FFFF 100%);
  text-align: center;
  color: #020C16;
  font-size: 2.2rem;
}

.timeBtn-m {
  cursor: pointer;
  padding: 3px 6px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.7rem;
}

.timeBtn-sel-m {
  cursor: pointer;
  padding: 4px 7px;
  border-radius: 4px;
  background: linear-gradient(90deg, #26E5FF 0%, #F1FFFF 100%);
  text-align: center;
  color: #020C16;
  font-size: 1.7rem;
}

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
  /* 建议配深色背景 */
  /* 背景主色灰色 */
  /* background-color: rgba(39, 39, 39, 1); */
  /* background-image: radial-gradient(rgba(29, 29, 29, 0.5) 2px, transparent 1px); */
  /* background-size: 10px 10px; */
  min-height: 537px;
  /* 点点间距 */
}

.right-bg-m {
  background: rgba(255, 255, 255, 0.15);
  /* 半透明白 */
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  /* 毛玻璃模糊 */
  -webkit-backdrop-filter: blur(10px);
  /* background-color: rgba(39, 39, 39, 0.7);
  background-image: radial-gradient(rgba(29, 29, 29, 0.9) 2px, transparent 1px);
  background-size: 8px 8px; */
  height: 55rem;
  overflow: auto;
}

.btn-bg-m {
  background-color: rgba(39, 39, 39, 0);
  background-image: radial-gradient(rgba(29, 29, 29, 0.9) 2px, transparent 1px);
  background-size: 8px 8px;
  overflow: auto;
}

.selectBtn {
  background: rgba(255, 255, 255, 0.1);
  padding: 17px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.no-selectBtn {
  background: rgba(0, 0, 0, 0.5);
  padding: 18px;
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

@keyframes bubbleFloat {
  0% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10px);
  }

  100% {
    transform: translateY(0);
  }
}

@keyframes bubbleFloatA {
  0% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(10px);
  }

  100% {
    transform: translateY(0);
  }
}

.animate-bubble {
  animation: bubbleFloat 6s ease-in-out infinite;
}

.animate-bubbleA {
  animation: bubbleFloatA 4s ease-in-out infinite;
}

.addBg {
  background: rgba(255, 255, 255, 0.15);
  /* 半透明白 */
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  /* 毛玻璃模糊 */
  -webkit-backdrop-filter: blur(10px);
}


/* .orbit {
  position: relative;
  width: 50%;
  height: 25%;
  border-radius: 50%;
  border: 1px dashed rgba(255, 255, 255, 0.2);
  animation: rotate 5s linear infinite;
}

.planet {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 20px;
  background: red;
  border-radius: 50%;
  transform: translate(100px, -50%);
}

@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
} */
</style>
