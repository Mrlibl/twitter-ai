<template>
  <section v-animate-onscroll="'animate__animated animate__fadeInUp'"
    class="relative w-5/6 mobile:w-[100%] mobile:px-2 pc:w-pc-body">
    <span class="">
      <span v-for="count of 2" :key="count" v-show="(count === 1 && !isBeginning) || (count === 2 && !isEnd)"
        class="text-white hover:scale-110 transition-all cursor-pointer absolute top-1/2 -translate-y-4 p-0.5 px-1.5"
        :class="{
          'pc:-left-48 mobile:-left-10': count === 1,
          'pc:-right-48 mobile:-right-10': count == 2,
        }" @click="count === 1 ? swiperRef.slidePrev() : swiperRef.slideNext()">
        <!-- <IconLeft v-if="count === 1" />
        <IconRight v-if="count === 2" /> -->
        <img src="../assets/images/Assets/left.svg" v-if="isPc && count === 1" class="mobile:w-10" />
        <img src="../assets/images/Assets/right.svg" v-if="isPc && count === 2" class="mobile:w-10" />
      </span>
    </span>
    <Swiper class="text-xl" :loop="false" @swiper="(v: any) => (swiperRef = v)" :pagination="{ clickable: true }"
      @slideChange="onSlideChange">
      <SwiperSlide v-for="content in [
        {
          id: 1,
          content: photo,
          contentA: mobile,
          title: $t('guide.title'),
        },
        {
          id: 2,
          content: photoA,
          contentA: mobileA,
          title: $t('guide.titleA'),
          text: $t('guide.content_wrap_A'),
          // route: '/invest',
        },
        {
          id: 3,
          content: photoB,
          contentA: mobileB,
          title: $t('guide.titleB'),
          // route: '/studio',
        },
        {
          id: 4,
          content: photoC,
          contentA: mobileC,
          title: $t('guide.titleC'),
          // route: '/studio',
        },
        {
          id: 5,
          content: photoD,
          contentA: mobileD,
          title: $t('guide.titleD'),
          // route: '/studio',
        },
      ]" :key="content.title">
        <div class="flex">
          <section class="flex flex-col w-[100%] text-white pc:px-10">
            <div class="flex justify-between text-6xl mobile:text-4xl text-white mb-10">
              {{ content.title }}
              <div v-if="content.id === 2 || content.id === 3" class="text-[#4C9BEA]"><a
                  href="https://s3.us-west-1.amazonaws.com/www.xar.name/Video/guide.mp4" target="_blank">{{
                    $t('guide.Video_Guide') }}</a></div>
            </div>
            <img :src="isPc ? content.content : content.contentA" @click="imageClick" />
            <div v-if="content.id === 1 && isPc" class="mt-10">
              <div class="flex items-center gap-8 mt-10">
                <div class="ponit">1</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">2</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_A')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">3</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_B')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">4</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_C')"></div>
              </div>
            </div>


            <div v-if="content.id === 2" class="mt-10">
              <div class="flex gap-8 mt-10">
                <div v-if="isPc">
                  <div class="ponit mt-2">1</div>
                </div>
                <div v-if="!isPc">
                  <div class="ponit-m mt-2">1</div>
                </div>
                <div class="text-[2.3rem] mobile:text-[2.1rem]" style="line-height: 2"
                  v-html="$t('guide.content_wrap_A')"></div>
              </div>
            </div>


            <div v-if="content.id === 3 && isPc" class="mt-10">
              <div class="flex items-center gap-8 mt-10">
                <div class="ponit">1</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapA_A')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">2</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapA_B')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">3</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapA_C')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">4</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapA_D')"></div>
              </div>
            </div>

            <div v-if="content.id === 4 && isPc" class="mt-10">
              <div class="flex items-center gap-8 mt-10">
                <div class="ponit">1</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapB_A')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">2</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapB_B')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">3</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapB_C')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">4</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapB_D')" style="line-height: 2"></div>
              </div>
              <!-- <div class="flex items-center gap-8 mt-10">
                <div class="ponit">1</div>
                <div class="text-[2.3rem]" style="line-height: 2" v-html="$t('guide.content_wrapB_A')"></div>
              </div>
              <div class="text-[2.3rem] ml-[5.5rem]" style="line-height: 2" v-html="$t('guide.content_wrapB_B')"></div>
              <div class="flex items-center gap-8 mt-10">
                <div class="ponit">2</div>
                <div class="text-[2.3rem]" style="line-height: 2" v-html="$t('guide.content_wrapB_C')"></div>
              </div>
              <div class="text-[2.3rem] ml-[5.5rem]" style="line-height: 2" v-html="$t('guide.content_wrapB_D')"></div> -->
            </div>

            <div v-if="content.id === 5 && isPc" class="mt-10">
              <div class="flex items-center gap-8 mt-10">
                <div class="ponit">1</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapC_A')"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">2</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapC_B')" style="line-height: 2"></div>
              </div>
              <div class="flex items-center gap-8 mt-16">
                <div class="ponit">3</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapC_C')" style="line-height: 2"></div>
              </div>
              <!-- <div class="flex items-center gap-8 mt-16">
                <div class="ponit">4</div>
                <div class="text-[2.3rem]" v-html="$t('guide.content_wrapC_D')"></div>
              </div> -->
            </div>

            <!-- 移动端的 -->
            <div v-if="content.id === 1 && !isPc" class="mt-10">
              <div class="flex items-center gap-8 mt-10">
                <div class="ponit-m">1</div>
                <div class="text-[2.1rem]" v-html="$t('guide.content')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m mt-1">2</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_A')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m mt-1">3</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_B')"></div>
              </div>
              <div class="flex items-center gap-8 mt-10">
                <div class="ponit-m">4</div>
                <div class="text-[2.1rem]" v-html="$t('guide.content_C')"></div>
              </div>
            </div>

            <div v-if="content.id === 3 && !isPc" class="mt-10">
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">1</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapA_A')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">2</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapA_B')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">3</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapA_C')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">4</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapA_D')"></div>
              </div>
            </div>


            <div v-if="content.id === 4 && !isPc" class="mt-10">
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">1</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapB_A')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">2</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapB_B')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">3</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapB_C')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">4</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapB_D')"></div>
              </div>
              <!-- <div class="flex gap-8 mt-10">
                <div class="ponit-m">1</div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapB_A')"></div>
              </div>
              <div class="text-[2.1rem] ml-[5rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapB_B')"></div>
              <div class="flex gap-8 mt-10">
                <div class="ponit-m">2</div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapB_C')"></div>
              </div>
              <div class="text-[2.1rem] ml-[5rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapB_D')"></div> -->
            </div>


            <div v-if="content.id === 5 && !isPc" class="mt-10">
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">1</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapC_A')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">2</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapC_B')"></div>
              </div>
              <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">3</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapC_C')"></div>
              </div>
              <!-- <div class="flex gap-8 mt-10">
                <div>
                  <div class="ponit-m">4</div>
                </div>
                <div class="text-[2.1rem]" style="line-height: 1.5" v-html="$t('guide.content_wrapC_D')"></div>
              </div> -->
            </div>



          </section>

        </div>
        <!-- <div class="text-[2rem] text-[#fff]">{{ swiperRef }}</div> -->

      </SwiperSlide>
    </Swiper>
    <div v-if="!isPc" class="w-full flex justify-center gap-4 absolute bottom-0">
      <div class="round" :style="{ background: activeIndex === 0 ? '#fff' : '' }">

      </div>
      <div class="round" :style="{ background: activeIndex === 1 ? '#fff' : '' }">

      </div>
      <div class="round" :style="{ background: activeIndex === 2 ? '#fff' : '' }">

      </div>
      <div class="round" :style="{ background: activeIndex === 3 ? '#fff' : '' }">

      </div>
      <div class="round" :style="{ background: activeIndex === 4 ? '#fff' : '' }">

      </div>
    </div>
  </section>


</template>

<script setup lang="ts">
// @ts-nocheck
import { ref, onMounted, nextTick } from 'vue'
// import { Button } from '@arco-design/web-vue'
// import { IconLeft, IconRight } from '@arco-design/web-vue/es/icon'
// import Eventbus from '@/common/api/Eventbus'
import { Swiper, SwiperSlide } from 'swiper/vue'
import photo from '../assets/images/Assets/pic_1.svg';
import photoA from '../assets/images/Assets/pic_2.svg';
import photoB from '../assets/images/Assets/pic_3.svg';
import photoC from '../assets/images/Assets/pic_4.svg';
import photoD from '../assets/images/Assets/pic_5.svg';
import mobile from '../assets/images/Assets/pic_1_m.svg';
import mobileA from '../assets/images/Assets/pic_2_m.svg';
import mobileB from '../assets/images/Assets/pic_3_m.svg';
import mobileC from '../assets/images/Assets/pic_4_m.svg';
import mobileD from '../assets/images/Assets/pic_5_m.svg';
import 'swiper/css'
import Eventbus from '@/common/Ts/Eventbus';

const props = defineProps({
  isPc: {
    type: Boolean,
    default: false,
  }
});

const swiperRef = ref()
const isBeginning = ref(true)
const isEnd = ref(false)
const needLoop = window.innerWidth > 1180 ? true : false
const currentLang = ref(localStorage.getItem("locale") || 'en');
// Eventbus.on('setLocale', (data) => {
//   currentLang.value = data
// })
const activeIndex = ref(0);
const onSlideChange = (e) => {
  activeIndex.value = e.activeIndex;
  console.log(activeIndex.value, 'activeIndex.value')
  if (!swiperRef.value) return
  isBeginning.value = swiperRef.value.isBeginning
  isEnd.value = swiperRef.value.isEnd
}

const imageClick = () => {
  // Eventbus.emit('isImage')
}

Eventbus.on('slideTo', () => {
  nextTick(() => {
    swiperRef.value?.slideTo(1) // 第二页
  })
})


onMounted(async () => {

});

</script>

<style lang="less" scoped>
// .bg {
//   background-image: url(./images/bg-visions.png);
//   background-repeat: no-repeat;
//   background-size: contain;
//   background-position: 50% 50%;
// }
.ponit {
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
  font-size: 2.2rem;
  width: 3.5rem;
  height: 3.5rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2rem
}

.ponit-m {
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
  font-size: 2rem;
  width: 3rem;
  height: 3rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2rem
}

.round {
  width: 1.2rem;
  height: 1.2rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2rem
}
</style>
