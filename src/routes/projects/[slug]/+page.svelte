<script lang="ts">
    import type { PageData } from './$types';

    let { data }: { data: PageData } = $props();
    const { project } = data;
</script>

<div class="max-w-7xl mx-auto px-6 md:px-8 pt-8 md:pt-14 pb-28 md:pb-36">

    <!-- Back -->
    <a
        href="/#projects"
        class="target inline-flex items-center gap-2 text-lightSlate/60 dark:text-darkSlate/60 synthetic-hover:text-highlight font-ui text-sm mb-10 md:mb-14"
    >
        <span class="text relative select-none">← Projects</span>
    </a>

    <!-- Header -->
    <div class="mb-8 md:mb-10">
        <h1 class="font-grotesk font-bold text-3xl md:text-4xl lg:text-5xl tracking-hero text-lightSlate dark:text-darkSlate">
            {project.name}
        </h1>
        <p class="font-ui text-sm tabular-nums text-lightSlate/60 dark:text-darkSlate/60 mt-3">
            {project.year}
        </p>
    </div>

    <!-- Tech stack tags -->
    {#if project.techStack.length > 0}
        <div class="flex flex-wrap gap-2 mb-10 md:mb-12">
            {#each project.techStack as tech}
                <span class="font-ui text-xs px-3 py-1 rounded-full border border-shine/[0.25] dark:border-shine/[0.15] text-highlight dark:text-shine">
                    {tech}
                </span>
            {/each}
        </div>
    {/if}

    <!-- Divider -->
    <hr class="border-lightSlate/[0.07] dark:border-darkSlate/[0.07] mb-10 md:mb-12" />

    <!-- HTML content -->
    <div class="content-prose">
        {@html project.content}
    </div>

    <!-- Divider -->
    <hr class="border-lightSlate/[0.07] dark:border-darkSlate/[0.07] mt-10 md:mt-14 mb-8 md:mb-10" />

    <!-- External link -->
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

    .content-prose :global(ul) {
        list-style-type: disc;
    }

    .content-prose :global(ol) {
        list-style-type: decimal;
    }

    .content-prose :global(li) {
        margin-bottom: 0.375rem;
    }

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

    /* Dark mode overrides */
    :global(.dark) .content-prose :global(h2),
    :global(.dark) .content-prose :global(h3) {
        color: var(--color-darkSlate);
    }

    :global(.dark) .content-prose :global(p),
    :global(.dark) .content-prose :global(ul),
    :global(.dark) .content-prose :global(ol) {
        color: color-mix(in srgb, var(--color-darkSlate) 80%, transparent);
    }

    :global(.dark) .content-prose :global(a) {
        color: var(--color-shine);
    }

    :global(.dark) .content-prose :global(blockquote) {
        color: color-mix(in srgb, var(--color-darkSlate) 60%, transparent);
    }
</style>
