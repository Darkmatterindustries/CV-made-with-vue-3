<script setup lang="ts">
import { ref } from 'vue';
import type { Skill } from './types/CVTypes';

// --- DATA (STATE) ---
const userName = "Maaz";
const userTitle = "Junior Software Engineer";

const skills = ref<Skill[]>([
  { id: 1, name: "Java", proficiency: 6, category: "Backend" },
  { id: 2, name: "C++", proficiency: 5, category: "Backend" },
  { id: 3, name: "Vue 3", proficiency: 2, category: "Frontend" },
  { id: 4, name: "Teamwork", proficiency: 9, category: "Soft Skills" }
]);

// --- NEW: FORM DATA ---
// These variables hold the data from the input boxes temporarily
const newSkillName = ref("");
const newSkillLevel = ref(1);
const newSkillCategory = ref<Skill['category']>("Backend"); 

// --- FUNCTIONS ---

const getProficiencyColor = (level: number): string => {
  if (level >= 8) return '#4caf50'; 
  if (level >= 5) return '#ff9800'; 
  return '#f44336'; 
};

// This function runs when you click "Add Skill"
const addSkill = () => {
  // 1. Validation: Don't add if the name is empty
  if (newSkillName.value.trim() === "") return;

  // 2. Create the new object
  const newSkill: Skill = {
    id: Date.now(), // Uses current time as a unique ID
    name: newSkillName.value,
    proficiency: newSkillLevel.value,
    category: newSkillCategory.value
  };

  // 3. Push to the array (The screen updates automatically!)
  skills.value.push(newSkill);

  // 4. Clear the input box
  newSkillName.value = "";
};
</script>

<template>
  <div class="cv-container">
    
    <header class="header">
      <img src="@/assets/smile.jpg" alt="Profile" class="profile-photo" />
      <div class="header-text">
        <h1>{{ userName }}</h1>
        <h3>{{ userTitle }}</h3>
      </div>
    </header>

    <hr />

    <section class="skills-section">
      <h2>My Skills</h2>
      
      <div v-for="skill in skills" :key="skill.id" class="skill-card">
        <div class="skill-info">
          <span class="skill-name">{{ skill.name }}</span>
          <span class="skill-category">({{ skill.category }})</span>
        </div>
        <div class="skill-level" :style="{ color: getProficiencyColor(skill.proficiency) }">
          Level: {{ skill.proficiency }}/10
        </div>
      </div>
    </section>

    <hr />

    <section class="add-skill-form">
      <h3>Add New Skill</h3>
      
      <div class="form-group">
        <label>Skill Name:</label>
        <input v-model="newSkillName" type="text" placeholder="e.g. Python" />
      </div>

      <div class="form-group">
        <label>Category:</label>
        <select v-model="newSkillCategory">
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Soft Skills">Soft Skills</option>
        </select>
      </div>

      <div class="form-group">
        <label>Level (1-10):</label>
        <input v-model="newSkillLevel" type="number" min="1" max="10" />
      </div>

      <button @click="addSkill" class="add-btn">Add Skill</button>
    </section>

  </div>
</template>

<style scoped>
/* Keeping previous styles and adding new form styles */
.cv-container {
  max-width: 500px;
  margin: 40px auto;
  font-family: 'Arial', sans-serif;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  color: #333;
}
.header { display: flex; align-items: center; gap: 20px; margin-bottom: 20px; }
.profile-photo { width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid #ddd; }
h1 { margin: 0; font-size: 1.5rem; }
h3 { margin: 0; color: #666; font-weight: normal; font-size: 1rem; }
.skill-card { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
.skill-name { font-weight: bold; }
.skill-category { color: #888; font-size: 0.9rem; margin-left: 5px; }
.skill-level { font-weight: bold; }

/* New Form Styles */
.add-skill-form { background: #f9f9f9; padding: 15px; border-radius: 8px; margin-top: 20px; }
.form-group { margin-bottom: 10px; display: flex; flex-direction: column; }
input, select { padding: 8px; border: 1px solid #ccc; border-radius: 4px; margin-top: 5px; }
.add-btn {
  background-color: #0D8ABC;
  color: white;
  border: none;
  padding: 10px;
  width: 100%;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}
.add-btn:hover { background-color: #086a91; }
</style>