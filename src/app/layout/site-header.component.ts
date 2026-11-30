import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleService } from '../locale.service';

@Component({
    selector: 'app-site-header',
    imports: [RouterLink],
    templateUrl: './site-header.component.html',
})
export class SiteHeaderComponent {
    protected readonly locale = inject(LocaleService);
    protected readonly text = this.locale.content;
    protected readonly open = signal(false);

    protected toggle(): void {
        this.open.update((value) => !value);
    }

    protected dismissMenu(button: HTMLButtonElement): void {
        if (this.open() && button.getClientRects().length) {
            this.close();
            button.focus();
        }
    }

    protected close(): void {
        this.open.set(false);
    }

    protected resumeHref(): string {
        return this.locale.lang() === 'en'
            ? this.text().links.resumeEn
            : this.text().links.resumePt;
    }
}
