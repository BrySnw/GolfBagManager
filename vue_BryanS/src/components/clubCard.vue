<script setup>
import {ref} from 'vue';

import driverImage from '../assets/images/driver.png';
import woodImage from '../assets/images/wood.png';
import hybridImage from '../assets/images/hybrid.png';
import ironImage from '../assets/images/iron.png';
import wedgeImage from '../assets/images/wedge.png';
import putterImage from '../assets/images/putter.png';

defineProps({
    club: {type: Object, required: true}
});

defineEmits(['edit', 'delete']);

const showNotes = ref(false);

const clubImages = {
    Driver: driverImage,
    Wood: woodImage,
    Hybrid: hybridImage,
    Iron: ironImage,
    Wedge: wedgeImage,
    Putter: putterImage
};

</script>
<template>
    <div class="club-card">
        <div class="club-row">

            <button class="club-image" @click="showNotes = !showNotes" 
            :aria-expanded="showNotes" :aria-label="'Toggle notes for ' + club.name">
                <img :src="clubImages[club.type] || driverImage" :alt="club.type"></button>

            <div class="club-info">
                <h3>{{ club.name }}</h3>
                <p>{{ club.brand }} | {{ club.loft }}°</p>
            </div>

            <div class="club-distance">
                <strong>{{ club.distance }}</strong>
                <p>yards</p>
            </div>

            <div class="club-actions">
                <button class="edit-btn" @click="$emit('edit', club)">Edit</button>
                <button class="delete-btn" @click="$emit('delete', club._id)">Delete</button>
            </div>
        </div>

        <div v-if="showNotes" class="club-notes">
            <strong>Notes:</strong>
            <p>{{ club.notes || 'No notes available.' }}</p>
        </div>
    </div>
</template>