<template>
  <Layout class="layout-homepage">

    <LazyHydrate when-idle>
      <home-intro />
    </LazyHydrate>
    
    <LazyHydrate when-visible>
      <home-about-me />
    </LazyHydrate>
    
    <LazyHydrate when-visible>
      <home-experience />
    </LazyHydrate>
    
  </Layout>
</template>

<script>
import LazyHydrate from 'vue-lazy-hydration'
import HomeIntro from '@/components/home/HomeIntro.vue'
import HomeAboutMe from '@/components/home/HomeAboutMe.vue'
import HomeExperience from '@/components/home/HomeExperience.vue'

export default {
  components: {
    LazyHydrate,
    HomeIntro,
    HomeAboutMe,
    HomeExperience
  },
  
  metaInfo: {
    title: 'Fractional CTO in Melbourne',
    meta: [
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://hardikshah.dev/' },
      { property: 'og:title', content: 'Hardik Shah, Fractional CTO in Melbourne' },
      { property: 'og:description', content: 'I retrofit AI into the product you already run, without a rewrite.' },
      { property: 'og:image', content: 'https://hardikshah.dev/share.png' },
      { name: 'twitter:card', content: 'summary_large_image' }
    ]
  }
}
</script>

<style>
@media screen and (min-width: 850px) {
  .layout-homepage header{
    border-color: transparent;  
  }
}
</style>


