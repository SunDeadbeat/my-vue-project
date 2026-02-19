<template>
  <div>
    <h2>Personajes</h2>
    <ul>
      <li v-for="character in characters" :key="character.id">{{ character.name }}</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import CharactersService from '@/services/CharactersService';
import type { PaginatedResponse } from '@/types/api.types';
import type { Character } from '@/types/character.types';

const characters = ref<PaginatedResponse<Character>['results']>([]);

onMounted(async () => {
  const response = await CharactersService.find<PaginatedResponse<Character>>('/characters');
  characters.value = response.data.results;
});
</script>
