#!/usr/bin/env node
import { writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';

const rl = createInterface({ input: process.stdin, output: process.stdout });

const name = await rl.question('Component name? ');
const answer = await rl.question('Include a scoped style block? (y/n) ');
rl.close();

const withStyle = answer.toLowerCase() === 'y';

const template = `<script setup lang="ts">
// ${name} component
</script>

<template>
  <div class="${name.toLowerCase()}"></div>
</template>
`;

if (withStyle) {
  template += `
<style scoped>
.${name.toLowerCase()} {
}
</style>
`;
}

await writeFile(`${name}.vue`, template);

console.log(`Created ${filename}`);
