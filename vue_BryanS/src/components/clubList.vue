<script setup>
import { computed } from 'vue';
import ClubCard from './clubCard.vue';

const props = defineProps({
    clubs: {type: Array, required: true},
    searchText: { type: String, default: ''}
});

defineEmits(['edit', 'delete']);

const filteredClubs = computed(() => {
    const search = props.searchText.toLowerCase().trim();

    return props.clubs.filter(club =>
        club.name.toLowerCase().includes(search) || club.brand.toLowerCase().includes(search) ||
        club.type.toLowerCase().includes(search));
});
</script>

<template>
    <div class="club-list">
        <ClubCard v-for="club in filteredClubs" :key="club._id" :club="club" 
        @edit="$emit('edit', $event)" @delete="$emit('delete', $event)"/>

        <p v-if="filteredClubs.length === 0" class="no-clubs">No clubs found.</p>
    </div>
</template>