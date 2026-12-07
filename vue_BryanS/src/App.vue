
<script setup>
import { ref, onMounted } from 'vue';
import ClubList from './components/clubList.vue';
import ClubForm from './components/clubForm.vue';

const API_URL = import.meta.env.VITE_API_URL ||
    'https://golfbagmanager-api.onrender.com/api/clubs';

const clubs = ref([]);
const searchText = ref('');
const showForm = ref(false);
const editingClub = ref(null);

const loading = ref(false);
const error = ref('');

// Retrieve all clubs
async function loadClubs() {
    loading.value = true;
    error.value = '';

    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Unable to retrieve clubs.');
        }
        clubs.value = await response.json();

    } catch (err) {error.value = err.message;} 
    finally {loading.value = false;}
}

// Open the add club form
function addClub() {
    editingClub.value = null;
    showForm.value = true;
}

// Open the edit club form
function editClub(club) {
    editingClub.value = club;
    showForm.value = true;
}

// Close the form
function closeForm() {
    showForm.value = false;
    editingClub.value = null;
}

// Add or update a club
async function saveClub(club) {
    error.value = '';
    try {
        let response;
        if (editingClub.value) {
            response = await fetch(`${API_URL}/${editingClub.value._id}`,{
                    method: 'PUT',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(club)
                }
            );
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify(club)
            });
        }
        if (!response.ok) {
            throw new Error('Unable to save club.');
        }
        closeForm();
        await loadClubs();
    } catch (err) {error.value = err.message;}
}

// Delete a club
async function deleteClub(id) {
    if (!confirm('Are you sure you want to delete this club?')) {
        return;
    }
    error.value = '';
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error('Unable to delete club.');
        }
        await loadClubs();
    } catch (err) {error.value = err.message;}
}

onMounted(loadClubs);
</script>

<template>
    <div class="container">
        <h1>My Golf Bag</h1>
        <input type="text" v-model="searchText" placeholder="Search clubs..." class="search-bar">
        <p v-if="error" class="error-message">{{ error }}</p>
        <p v-if="loading" class="loading-message">Loading clubs...</p>
        <ClubList v-else :clubs="clubs" :searchText="searchText" @edit="editClub" @delete="deleteClub"/>
        <button v-if="!showForm" class="add-club-btn" @click="addClub">+ Add a Club</button>
        <ClubForm v-if="showForm" :editingClub="editingClub" @save="saveClub" @cancel="closeForm"/>
    </div>
</template>