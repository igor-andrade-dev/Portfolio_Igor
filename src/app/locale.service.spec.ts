import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { SiteHeaderComponent } from './layout/site-header.component';
import { LocaleService } from './locale.service';

describe('idioma do portfólio', () => {
    function setup(options: {
        stored?: string | null;
        language?: string;
        languages?: string[];
        storageFails?: boolean;
        withoutView?: boolean;
    }) {
        TestBed.resetTestingModule();
        const store = new Map<string, string>();
        if (options.stored) {
            store.set('portfolio-lang', options.stored);
        }
        const localStorage = {
            getItem: (key: string): string | null => {
                if (options.storageFails) {
                    throw new Error('storage indisponível');
                }
                return store.get(key) ?? null;
            },
            setItem: (key: string, value: string): void => {
                if (options.storageFails) {
                    throw new Error('storage indisponível');
                }
                store.set(key, value);
            },
        };
        const document = {
            documentElement: { lang: 'pt-BR' },
            defaultView: options.withoutView
                ? null
                : {
                      localStorage,
                      navigator: {
                          language: options.language ?? '',
                          languages: options.languages ?? [],
                      },
                  },
        };

        TestBed.configureTestingModule({
            providers: [{ provide: DOCUMENT, useValue: document }],
        });

        const locale = TestBed.inject(LocaleService);
        TestBed.flushEffects();
        return { locale, document, store };
    }

    it('prioriza a preferência manual salva', () => {
        const saved = setup({ stored: 'en', language: 'pt-BR' });
        expect(saved.locale.lang()).toBe('en');
        expect(saved.document.documentElement.lang).toBe('en');

        const portuguese = setup({ stored: 'pt', language: 'en-US' });
        expect(portuguese.locale.lang()).toBe('pt');
        expect(portuguese.document.documentElement.lang).toBe('pt-BR');
    });

    it('detecta português na primeira visita e usa inglês para os demais idiomas', () => {
        expect(setup({ language: 'pt-BR' }).locale.lang()).toBe('pt');
        expect(setup({ language: 'pt-PT' }).locale.lang()).toBe('pt');
        expect(setup({ language: 'en-US' }).locale.lang()).toBe('en');
        expect(setup({ language: 'es-ES' }).locale.lang()).toBe('en');
        expect(setup({ languages: ['fr-FR'] }).locale.lang()).toBe('en');
    });

    it('usa PT-BR quando o idioma do navegador não pode ser identificado', () => {
        expect(setup({}).locale.lang()).toBe('pt');
        expect(setup({ withoutView: true }).locale.lang()).toBe('pt');
        expect(
            setup({ storageFails: true, withoutView: true }).locale.lang()
        ).toBe('pt');
        expect(setup({ storageFails: true, language: 'en-US' }).locale.lang()).toBe(
            'en'
        );
    });

    it('grava somente a escolha manual e mantém o currículo no idioma ativo', () => {
        const firstVisit = setup({ language: 'en-US' });
        expect(firstVisit.store.size).toBe(0);
        expect(firstVisit.document.documentElement.lang).toBe('en');

        firstVisit.locale.use('pt');
        TestBed.flushEffects();
        expect(firstVisit.store.get('portfolio-lang')).toBe('pt');
        expect(firstVisit.document.documentElement.lang).toBe('pt-BR');

        firstVisit.locale.use('en');
        expect(firstVisit.store.get('portfolio-lang')).toBe('en');

        const blocked = setup({ language: 'pt-BR', storageFails: true });
        expect(() => blocked.locale.use('en')).not.toThrow();
        expect(blocked.locale.lang()).toBe('en');
        expect(blocked.locale.content().links.resumeEn).toBe(
            'assets/resume/Igor_Andrade_Backend_EN.pdf'
        );
    });

    it('sincroniza o único link de currículo com o idioma ativo', () => {
        const previous = localStorage.getItem('portfolio-lang');
        localStorage.removeItem('portfolio-lang');
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            imports: [SiteHeaderComponent],
            providers: [provideRouter(routes)],
        });

        const locale = TestBed.inject(LocaleService);
        locale.use('en');
        TestBed.flushEffects();
        const fixture = TestBed.createComponent(SiteHeaderComponent);
        fixture.detectChanges();
        const links = fixture.nativeElement.querySelectorAll(
            'a[download]'
        ) as NodeListOf<HTMLAnchorElement>;
        expect(links.length).toBe(1);
        expect(links[0].textContent?.trim()).toBe('Résumé');
        expect(links[0].getAttribute('href')).toBe(
            'assets/resume/Igor_Andrade_Backend_EN.pdf'
        );
        expect(document.documentElement.lang).toBe('en');

        locale.use('pt');
        TestBed.flushEffects();
        fixture.detectChanges();
        expect(links[0].getAttribute('href')).toBe(
            'assets/resume/Igor_Andrade_Backend.pdf'
        );
        expect(links[0].textContent?.trim()).toBe('Currículo');
        expect(document.documentElement.lang).toBe('pt-BR');

        if (previous === null) {
            localStorage.removeItem('portfolio-lang');
        } else {
            localStorage.setItem('portfolio-lang', previous);
        }
    });
});
