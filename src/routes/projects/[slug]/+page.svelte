<script lang="ts">
    import type { PageData } from './$types';

    let { data }: { data: PageData } = $props();
    const { project } = data;

    function scoreColor(score: number): string {
        if (score >= 90) return '#22c55e';
        if (score >= 50) return '#f5a623';
        return '#ef4444';
    }

    const displayChips = project.chips ?? project.techStack;
</script>

<div class="max-w-7xl mx-auto px-6 md:px-8 pt-8 md:pt-14 pb-28 md:pb-36">

    <!-- Back -->
    <a
        href="/#projects"
        class="target inline-flex items-center gap-2 text-lightSlate/60 dark:text-darkSlate/60 synthetic-hover:text-highlight font-ui text-sm mb-10 md:mb-14"
    >
        <span class="text relative select-none">← Projects</span>
    </a>

    <!-- Hero -->
    <div class="mb-16 md:mb-20">
        <h1 class="font-grotesk font-bold text-3xl md:text-4xl lg:text-5xl tracking-hero text-lightSlate dark:text-darkSlate leading-tight">
            {project.name}{#if project.subtitle}<span class="text-lightSlate/50 dark:text-darkSlate/50"> — {project.subtitle}</span>{/if}
        </h1>
        <p class="font-ui text-sm tabular-nums text-lightSlate/60 dark:text-darkSlate/60 mt-3">
            {project.year}
        </p>

        {#if project.subhead}
            <p class="font-ui text-base md:text-lg text-lightSlate/75 dark:text-darkSlate/75 mt-6 max-w-2xl leading-relaxed">
                {project.subhead}
            </p>
        {/if}

        {#if displayChips.length > 0}
            <div class="flex flex-wrap gap-2 mt-6">
                {#each displayChips as chip}
                    <span class="font-ui text-xs px-3 py-1 rounded-full border border-shine/[0.25] dark:border-shine/[0.15] text-highlight dark:text-shine">
                        {chip}
                    </span>
                {/each}
            </div>
        {/if}

        {#if project.links && project.links.length > 0}
            <div class="flex flex-wrap items-center gap-5 mt-7">
                {#each project.links as link}
                    <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="target inline-flex"
                    >
                        <span class="text relative select-none font-grotesk font-medium text-lightSlate dark:text-darkSlate synthetic-hover:text-highlight">
                            {link.label} ↗
                        </span>
                    </a>
                {/each}
            </div>
        {/if}
    </div>

    <!-- Highlights -->
    {#if project.highlights && project.highlights.length > 0}
        <div class="mb-20 md:mb-28">
            <h2 class="font-ui text-xs uppercase tracking-widest text-highlight dark:text-shine mb-12 md:mb-16">
                Highlights
            </h2>
            <div class="flex flex-col gap-20 md:gap-28">
                {#each project.highlights as block, i}
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">

                        <!-- Media: left on even, right on odd -->
                        <div class={i % 2 !== 0 ? 'md:order-last' : ''}>
                            {#if block.mediaSrc}
                                {#if block.mediaType === 'video'}
                                    <video
                                        src={block.mediaSrc}
                                        autoplay
                                        loop
                                        muted
                                        playsinline
                                        class="w-full rounded-xl"
                                    ></video>
                                {:else}
                                    <img
                                        src={block.mediaSrc}
                                        alt={block.mediaAlt ?? block.headline}
                                        class="w-full rounded-xl"
                                    />
                                {/if}
                            {:else}
                                <div class="aspect-video rounded-xl bg-shine/[0.04] dark:bg-shine/[0.06] border border-shine/[0.12] dark:border-shine/[0.08] flex items-center justify-center">
                                    <span class="font-ui text-xs text-lightSlate/25 dark:text-darkSlate/25">
                                        Media
                                    </span>
                                </div>
                            {/if}
                        </div>

                        <!-- Content -->
                        <div>
                            <span class="font-ui text-xs tabular-nums text-highlight dark:text-shine opacity-50 mb-3 block">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 class="font-grotesk font-semibold text-xl md:text-2xl text-lightSlate dark:text-darkSlate mb-4">
                                {block.headline}
                            </h3>
                            <p class="font-ui text-sm md:text-[0.9375rem] text-lightSlate/70 dark:text-darkSlate/70 leading-relaxed mb-5">
                                {block.description}
                            </p>
                            <ul class="flex flex-col gap-2">
                                {#each block.bullets as bullet}
                                    <li class="font-ui text-sm text-lightSlate/55 dark:text-darkSlate/55 flex items-baseline gap-2.5">
                                        <span class="text-highlight dark:text-shine shrink-0">—</span>
                                        <span>{bullet}</span>
                                    </li>
                                {/each}
                            </ul>
                        </div>

                    </div>
                {/each}
            </div>
        </div>
    {/if}

    <!-- Stack -->
    {#if project.buildSummary}
        {@const bs = project.buildSummary}
        <div class="mb-10 md:mb-12">
            <h2 class="font-ui text-xs uppercase tracking-widest text-highlight dark:text-shine mb-8">
                Stack
            </h2>
            <dl class="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-lightSlate/[0.07] dark:border-darkSlate/[0.07] pt-8">
                <div>
                    <dt class="font-ui text-xs uppercase tracking-wider text-lightSlate/40 dark:text-darkSlate/40 mb-1.5">Tech</dt>
                    <dd class="font-grotesk font-medium text-lightSlate dark:text-darkSlate">{bs.tech}</dd>
                </div>
                {#if bs.cms}
                    <div>
                        <dt class="font-ui text-xs uppercase tracking-wider text-lightSlate/40 dark:text-darkSlate/40 mb-1.5">CMS</dt>
                        <dd class="font-grotesk font-medium text-lightSlate dark:text-darkSlate">{bs.cms}</dd>
                    </div>
                {/if}
                {#if bs.scope}
                    <div>
                        <dt class="font-ui text-xs uppercase tracking-wider text-lightSlate/40 dark:text-darkSlate/40 mb-1.5">Scope</dt>
                        <dd class="font-grotesk font-medium text-lightSlate dark:text-darkSlate">{bs.scope}</dd>
                    </div>
                {/if}
            </dl>
        </div>
    {/if}

    <!-- Outcomes -->
    {#if project.outcomes}
        {@const o = project.outcomes}
        <div class="mb-10 md:mb-12 border-t border-lightSlate/[0.07] dark:border-darkSlate/[0.07] pt-8 md:pt-10">
            <h2 class="font-ui text-xs uppercase tracking-widest text-highlight dark:text-shine mb-8">
                Outcomes
            </h2>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-4">
                {#each [
                    { label: 'Performance', score: o.performance },
                    { label: 'Accessibility', score: o.accessibility },
                    { label: 'Best Practices', score: o.bestPractices },
                    { label: 'SEO', score: o.seo },
                ] as item}
                    <div>
                        <span
                            class="block font-grotesk text-3xl md:text-4xl font-bold leading-none"
                            style="color: {scoreColor(item.score)}"
                        >
                            {item.score}
                        </span>
                        <span class="block font-ui text-xs text-lightSlate/50 dark:text-darkSlate/50 mt-1.5">
                            {item.label}
                        </span>
                    </div>
                {/each}
            </div>
            {#if o.note}
                <p class="font-ui text-xs text-lightSlate/35 dark:text-darkSlate/35">
                    Lighthouse · {o.note}
                </p>
            {/if}
        </div>
    {/if}

    <!-- Role -->
    {#if project.role}
        <div class="border-t border-lightSlate/[0.07] dark:border-darkSlate/[0.07] pt-8 md:pt-10 mb-10 md:mb-12">
            <span class="font-ui text-xs uppercase tracking-widest text-lightSlate/40 dark:text-darkSlate/40 block mb-1.5">Role</span>
            <span class="font-ui text-sm text-lightSlate/60 dark:text-darkSlate/60">{project.role}</span>
        </div>
    {/if}

    <!-- HTML content fallback -->
    {#if project.content}
        <div class="mb-16 md:mb-20 content-prose">
            {@html project.content}
        </div>
    {/if}

    <!-- Divider + CTA -->
    <hr class="border-lightSlate/[0.07] dark:border-darkSlate/[0.07] mb-8 md:mb-10" />

    <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        class="target inline-flex"
    >
        <span class="text relative select-none font-grotesk text-xl md:text-2xl font-medium shiny synthetic-hover:text-highlight">
            {project.urlLabel} ↗
        </span>
    </a>

</div>

<style>
    .content-prose :global(h2) {
        font-family: var(--font-grotesk);
        font-size: 1.5rem;
        font-weight: 600;
        margin-top: 2.5rem;
        margin-bottom: 1rem;
        color: var(--color-lightSlate);
    }

    .content-prose :global(h3) {
        font-family: var(--font-grotesk);
        font-size: 1.125rem;
        font-weight: 600;
        margin-top: 2rem;
        margin-bottom: 0.75rem;
        color: var(--color-lightSlate);
    }

    .content-prose :global(p) {
        font-family: var(--font-ui);
        font-size: 1.0625rem;
        line-height: 1.75;
        margin-bottom: 1.25rem;
        color: color-mix(in srgb, var(--color-lightSlate) 80%, transparent);
    }

    .content-prose :global(ul),
    .content-prose :global(ol) {
        font-family: var(--font-ui);
        font-size: 1.0625rem;
        line-height: 1.75;
        margin-bottom: 1.25rem;
        padding-left: 1.5rem;
        color: color-mix(in srgb, var(--color-lightSlate) 80%, transparent);
    }

    .content-prose :global(ul) { list-style-type: disc; }
    .content-prose :global(ol) { list-style-type: decimal; }
    .content-prose :global(li) { margin-bottom: 0.375rem; }

    .content-prose :global(a) {
        color: var(--color-highlight);
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .content-prose :global(img) {
        width: 100%;
        border-radius: 1rem;
        margin-top: 2rem;
        margin-bottom: 2rem;
    }

    .content-prose :global(blockquote) {
        border-left: 2px solid var(--color-shine);
        padding-left: 1.25rem;
        margin: 1.5rem 0;
        font-style: italic;
        color: color-mix(in srgb, var(--color-lightSlate) 60%, transparent);
    }

    :global(.dark) .content-prose :global(h2),
    :global(.dark) .content-prose :global(h3) {
        color: var(--color-darkSlate);
    }

    :global(.dark) .content-prose :global(p),
    :global(.dark) .content-prose :global(ul),
    :global(.dark) .content-prose :global(ol) {
        color: color-mix(in srgb, var(--color-darkSlate) 80%, transparent);
    }

    :global(.dark) .content-prose :global(a) { color: var(--color-shine); }

    :global(.dark) .content-prose :global(blockquote) {
        color: color-mix(in srgb, var(--color-darkSlate) 60%, transparent);
    }
</style>
