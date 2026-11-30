<script setup>
import Button from '../../components/Button/Button.vue'
</script>

<template>
  <div class="main-contact">
    <div class="contact-text">
      <p class="title">Contact</p>
      <p class="sub-title">
        I would love to hear about your project and how I could help. Send me an email or book a
        call, and I’ll get back to you as soon as possible.
      </p>
    </div>
    <div class="contact-links">
      <a class="email" href="mailto:daraoloye99@gmail.com">daraoloye99@gmail.com</a>
      <Button button-text="Book a call" href="https://cal.com/oloye-oluwadara-abqnav/30min" />
    </div>
  </div>
</template>

<style lang="scss" scoped src="./Contact.scss"></style>
