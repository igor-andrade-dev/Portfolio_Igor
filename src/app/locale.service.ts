import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { siteEn } from './content/site.en';
import { PortfolioContent, sitePt } from './content/site';

export type LocaleId = 'pt' | 'en';

const storageKey = 'portfolio-lang';

@Injectable({ providedIn: 'root' })
export class LocaleService {
    private readonly document = inject(DOCUMENT);
    readonly lang = signal<LocaleId>(this.read());
    readonly content = computed<PortfolioContent>(() => (this.lang() === 'en' ? siteEn : sitePt));

    constructor() {
        effect(() => {
            const lang = this.lang();
            this.document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
        });
    }

    use(lang: LocaleId): void {
        this.lang.set(lang);
        try {
            this.document.defaultView?.localStorage.setItem(storageKey, lang);
        } catch {
            // A escolha manual continua valendo nesta visita se o armazenamento falhar.
        }
    }

    private read(): LocaleId {
        return this.storedPreference() ?? this.browserLocale();
    }

    private storedPreference(): LocaleId | null {
        try {
            const value = this.document.defaultView?.localStorage.getItem(storageKey);
            return value === 'pt' || value === 'en' ? value : null;
        } catch {
            return null;
        }
    }

    private browserLocale(): LocaleId {
        try {
            const navigator = this.document.defaultView?.navigator;
            const tag = `${navigator?.language || navigator?.languages?.[0] || ''}`.trim();
            if (!tag) {
                return 'pt';
            }
            return tag.toLowerCase().split('-')[0] === 'pt' ? 'pt' : 'en';
        } catch {
            return 'pt';
        }
    }
}
