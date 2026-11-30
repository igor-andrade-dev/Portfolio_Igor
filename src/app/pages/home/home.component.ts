import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleService } from '../../locale.service';

@Component({
    selector: 'app-home',
    imports: [NgOptimizedImage, RouterLink],
    templateUrl: './home.component.html',
})
export class HomeComponent {
    protected readonly locale = inject(LocaleService);
    protected readonly text = this.locale.content;

    protected readonly featuredProject = computed(() =>
        this.text().projects.find((project) => project.tier === 'featured')
    );
    protected readonly productionProjects = computed(() =>
        this.text().projects.filter((project) => project.tier === 'production')
    );
    protected readonly supportingProjects = computed(() =>
        this.text().projects.filter((project) => project.tier === 'supporting')
    );

    protected resumeHref(): string {
        return this.locale.lang() === 'en'
            ? this.text().links.resumeEn
            : this.text().links.resumePt;
    }
}
