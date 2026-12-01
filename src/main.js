// Import global styles
import '~/assets/style/index.scss'

// Add global components
import Layout from '~/layouts/Default.vue'
import Section from '~/components/Section.vue'
import Card from '~/components/Card'

import VueScrollTo from 'vue-scrollto'

import Typography from 'typography'

const typography = new Typography({
  baseFontSize: '18px',
  baseLineHeight: 1.6,
  scaleRatio: 1.9,
  headerFontFamily: ['Heebo', 'Calibre', 'Helvetica','Helvetica Neue', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
  bodyFontFamily: ['Heebo', 'Calibre', 'Helvetica','Helvetica Neue', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
  overrideStyles: ({ adjustFontSizeTo, rhythm }, options, styles) => ({
    a: {
      fontFamily: ['SFMono', 'Fira Code', 'Fira Mono', 'Roboto Mono', 'Lucida Console', 'Monaco', 'monospace'].join(','),
    },
  })
})

export default function (Vue, { head, router, isServer }) {
  Vue.component('Layout', Layout)
  Vue.component('Section', Section)
  Vue.component('Card', Card)

  Vue.use(VueScrollTo)

  head.link.push({
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css?family=Heebo&display=swap'
  })

  head.style.push({
    type: 'text/css',
    cssText: typography.toString()
  })

  // Google Analytics 4. Page views on route changes come from the
  // property's enhanced measurement, so no router hook is needed.
  if (!isServer && process.env.NODE_ENV === 'production') {
    const id = 'G-X88FBP2EFT'
    const tag = document.createElement('script')
    tag.async = true
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    document.head.appendChild(tag)
    window.dataLayer = window.dataLayer || []
    window.gtag = function () { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', id)
  }
}
