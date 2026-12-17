<script setup>
import AppButton from "../../components/Button/Button.vue";
import { cv } from "../../data/socialLinks";
</script>

<template>
  <div class="main-introduction">
    <h1 class="header">Nice to meet you! I'm <span class="name">Oluwadara Oloye</span></h1>
    <p class="xs bio">
      Based in Nigeria, I am a software engineer passionate about building software products that proffer real-life solutions to
      real problems.
    </p>
    <div class="contact-me">
      <AppButton button-text="Contact Me" href="#contact"/>
      <AppButton
        button-text="View CV"
        :href="cv.view"
        target="_blank"
        rel="noopener"
      />
      <AppButton button-text="Download CV" :href="cv.download" />
    </div>
  </div>
</template>


<style lang="scss" scoped src="./Introduction.scss"></style>
