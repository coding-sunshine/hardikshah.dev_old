<template>
  <Section class="about" id="about">
    <div class="grid-cols grid-cols--gap-large grid-cols--full-md">

      <Card title="About Me">
        <p>
          Hello! I'm Hardik, a fractional CTO based in Melbourne, Australia. I have been building software for 18+ years, and these days I retrofit AI into the product you already run, without a rewrite.
          <h4>Early Years</h4>
          <p>
            I started in 2006 on the founding engineering team at Kraff Softwares, a startup in Ahmedabad, building web applications for a US-based firm.
          </p>
          <h4>The Journey</h4>
          <p>
            In 2010 I joined Clubwebsite in the UK. In 2011 I co-founded <a target="_blank" rel="noopener noreferrer" href="https://aecordigital.com">Aecor Digital</a> and ran its engineering as the team grew from 2 engineers to 35+ across India and a UK branch. I led it until 2019, remotely for the last two years.
          </p>
          <h4>Now</h4>
          <p>
            I moved to Melbourne in 2017. Today I work as a fractional CTO, helping product companies add AI to software they already run. If that is you, <a target="_blank" rel="noopener noreferrer" href="https://calendly.com/hardsshah/30mins">book a 30 minute call</a>.
          </p>
          <h4>Away from the keyboard</h4>
          <p>
            I study Sanskrit and build apps for it. I studied mathematics and trained in animation, and I still do both. My hobby project is <a target="_blank" rel="noopener noreferrer" href="https://wanderstacks.com">wanderstacks</a>: 52 of the world's great libraries, rebuilt in a browser. I read philosophy from more than one tradition and haven't picked a side, and the rest goes to music, languages and travel. Some people need sunshine to work. Mine sits on the keyboard: Sunshine is my cat, and my GitHub handle, coding-sunshine, is named after her.
          </p>
          <p>
            Here are a few technologies I've been working with recently:
          </p>
          <ul class="bullet-list mb">
            <li><Bullet /><a href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer">TypeScript</a></li>
            <li><Bullet /><a href="https://react.dev" target="_blank" rel="noopener noreferrer">React</a></li>
            <li><Bullet /><a href="https://laravel.com" target="_blank" rel="noopener noreferrer">Laravel</a></li>
          </ul>
          <ul class="bullet-list mb">
            <li><Bullet /><a href="https://www.python.org" target="_blank" rel="noopener noreferrer">Python</a></li>
            <li><Bullet /><a href="https://www.anthropic.com/claude" target="_blank" rel="noopener noreferrer">Claude and LLMs</a></li>
            <li><Bullet /><a href="https://expo.dev" target="_blank" rel="noopener noreferrer">Expo</a></li>
          </ul>
          <ul class="bullet-list mb">
            <li><Bullet /><a href="https://astro.build" target="_blank" rel="noopener noreferrer">Astro</a></li>
            <li><Bullet /><a href="https://playwright.dev" target="_blank" rel="noopener noreferrer">Playwright</a></li>
            <li><Bullet /><a href="https://aws.amazon.com" target="_blank" rel="noopener noreferrer">AWS</a></li>
          </ul>
      </Card>
    </div>
  </Section>
</template>

<script>
import Bullet from '~/assets/images/bullet.svg'

export default {
  components: {
    Bullet,
  }
}
</script>

<style lang="scss">
.about {

  min-height: calc(100vh);
  display: flex;
  align-items: center;

  .bullet-list {
    display: inline-block;
    margin-right: 2rem;
  }

  .bullet-list li {
    margin-bottom: .3rem;
  }

  .card__inner {
    padding: 30px 40px;
  }

  @media screen and (max-width: 850px) {
    .card {
      margin-bottom: 40px;
    }
  }

}
</style>
