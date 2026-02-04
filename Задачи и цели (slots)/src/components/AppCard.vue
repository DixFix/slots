<template>
  <v-card class="mt-4" :color="color" :elevation="elevation">
    <v-card-title v-if="$slots.title">
      <slot name="title"></slot>
    </v-card-title>
    
    <v-card-text>
      <slot></slot>
    </v-card-text>
    
    <v-card-actions v-if="$slots.actions">
      <slot name="actions"></slot>
    </v-card-actions>
  </v-card>
</template>

<script>
export default {
  name: 'AppCard',
  props: {
    color: {
      type: String,
      default: ''
    },
    elevation: {
      type: [String, Number],
      default: 2
    }
  }
}
</script>