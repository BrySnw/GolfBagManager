<script setup>
import {ref, watch} from 'vue';

const props = defineProps({
    editingClub: {type: Object, default: null}
});

const emit = defineEmits(['save', 'cancel']);

const form = ref({
    name: '',
    brand: '',
    type: '',
    loft: '',
    distance: '',
    notes: ''
});

watch(() => props.editingClub, (club) => {
    if (club) {
        form.value = { ...club };
    } else {
        form.value = {
            name: '',
            brand: '',
            type: '',
            loft: '',
            distance: '',
            notes: ''
        };
    }
}, { immediate: true });

function submitForm() {
    emit('save', { ...form.value });
}
</script>

<template>
    <div class="club-form">
        <h2>{{ editingClub ? 'Edit Club' : 'Add a Club' }}</h2>

        <form @submit.prevent="submitForm">
            <div class="form-group">
                <label>Club Name</label>
                <input type="text" v-model="form.name" required>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label>Brand</label>
                    <input type="text" v-model="form.brand" required>
                </div>

                <div class="form-group">
                    <label>Club Type</label>
                    <select v-model="form.type" required>
                        <option value="" disabled>Select a type</option>
                        <option>Driver</option>
                        <option>Wood</option>
                        <option>Hybrid</option>
                        <option>Iron</option>
                        <option>Wedge</option>
                        <option>Putter</option>
                    </select>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label>Loft (°)</label>
                    <input type="number" v-model.number="form.loft" min="0" step="0.5" required>
                </div>

                <div class="form-group">
                    <label>Distance (yards)</label>
                    <input type="number" v-model.number="form.distance" min="0" required>
                </div>
            </div>

            <div class="form-group">
                <label>Notes</label>
                <textarea v-model="form.notes" rows="3"></textarea>
            </div>

            <div class="form-actions">
                <button type="submit" class="save-btn"> {{ editingClub ? 'Save Changes' : 'Add Club' }}</button>

                <button type="button" class="cancel-btn" @click="$emit('cancel')">Cancel</button>
            </div>
        </form>
    </div>
</template>