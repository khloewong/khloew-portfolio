import { defineConfig } from 'astro/config';
import cfg from './site.config.mjs';

// "astro dev" runs on your computer at the plain address.
// "astro build" (used when publishing) adds the folder name needed for github.io.
const isBuild = process.argv.includes('build');

const site = cfg.customDomainLive ? cfg.customDomain : `https://${cfg.githubUser}.github.io`;
const base = cfg.customDomainLive || !isBuild ? '/' : `/${cfg.repoName}`;

export default defineConfig({ site, base, trailingSlash: 'always' });
