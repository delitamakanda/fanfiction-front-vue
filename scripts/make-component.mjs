import { writeFile } from 'node:fs/promises';

const name = process.argv[2];

if (!name) {
  console.error('Please provide a component name.');
  console.error('Usage: node make-component.mjs MyComponent');
  process.exit(1);
}

const template = `<script setup lang="ts">
// ${name} component

<template>
  <div class="${name.toLowerCase()}">
    <!-- ${name} -->
  </div>
</template>
</script>
`;

const filename = `${name}.vue`;
await writeFile(filename, template);

console.log(`Created ${filename}`);
