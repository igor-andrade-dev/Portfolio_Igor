import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../app.routes';
import { HomeComponent } from '../pages/home/home.component';
import { RegulaTrackComponent } from '../pages/regulatrack/regulatrack.component';
import { siteEn } from './site.en';
import { sitePt, siteUrl } from './site';

describe('conteúdo do portfólio', () => {
    const locales = [sitePt, siteEn];

    it('preserva fotografia, currículos e links públicos nos dois idiomas', () => {
        for (const site of locales) {
            expect(site.links.photo).toBe('assets/igor.jpg');
            expect(site.links.resumePt).toBe(
                'assets/resume/Igor_Andrade_Backend.pdf'
            );
            expect(site.links.resumeEn).toBe(
                'assets/resume/Igor_Andrade_Backend_EN.pdf'
            );
            expect(site.links.linkedin).toBe(
                'https://www.linkedin.com/in/igor-andrade-dev/'
            );
            expect(site.links.github).toBe(
                'https://github.com/igor-andrade-dev'
            );
            expect(site.links.devto).toBe('https://dev.to/igordevfullstack');
            expect(site.links.regulatrackRepo).toBe(
                'https://github.com/igor-andrade-dev/RegulaTrack'
            );
        }
    });

    it('usa o domínio canônico e mantém credenciais verificáveis', () => {
        expect(siteUrl).toBe('https://www.igorandrade.dev.br');
        for (const site of locales) {
            expect(site.projects.map((project) => project.id)).toContain(
                'regulatrack'
            );
            expect(site.projects.map((project) => project.id)).toContain(
                'microservicos'
            );
            expect(site.projects.map((project) => project.id)).toContain(
                'autenticare'
            );
            expect(site.credentials.map((item) => item.href)).toEqual([
                'https://www.credly.com/badges/2271ceb0-b06c-4f8c-bdb3-82bb8955e30a',
                'https://www.credly.com/badges/a89c08a3-adf7-4b22-b316-104fc9b2f1bf',
            ]);
            const assembly = site.experience[0];
            const assemblyText =
                `${assembly.summary} ${assembly.points.join(' ')}`.toLowerCase();
            expect(assembly.organization).toContain('Assembleia Legislativa');
            expect(assemblyText).toContain('kali');
            expect(assemblyText).toMatch(/develop|desenvolv/);
            expect(assemblyText).not.toContain('owasp');
        }
        expect(JSON.stringify(locales)).not.toContain(
            'portfolio-igor-angular.vercel.app'
        );
        expect(JSON.stringify(locales)).not.toContain('alwaysdata.net');
    });

    it('não classifica o perfil como júnior nem publica segredo', () => {
        const serialized = JSON.stringify(locales).toLowerCase();
        expect(serialized).not.toContain('júnior');
        expect(serialized).not.toContain('junior');
        expect(serialized).not.toContain('password');
        expect(serialized).not.toContain('senha:');
    });

    it('mantém paridade estrutural entre PT e EN e preserva cargos contratuais', () => {
        expect(sitePt.nav.length).toBe(siteEn.nav.length);
        expect(sitePt.experience.length).toBe(siteEn.experience.length);
        expect(sitePt.projects.map((p) => p.id)).toEqual(
            siteEn.projects.map((p) => p.id)
        );
        expect(sitePt.labs.length).toBe(siteEn.labs.length);
        expect(sitePt.securityPillars.length).toBe(
            siteEn.securityPillars.length
        );
        expect(sitePt.stack.length).toBe(siteEn.stack.length);
        expect(sitePt.flow.length).toBe(siteEn.flow.length);
        expect(sitePt.flow.length).toBe(4);

        expect(sitePt.role).toContain('Desenvolvedor de Software');
        expect(siteEn.role).toContain('Software Developer');
        expect(sitePt.experience[0].role).toBe('Analista Desenvolvedor Web');
        expect(siteEn.experience[0].role).toBe('Web Developer Analyst');
        expect(sitePt.experience[1].role).toBe('Técnico de Campo');
        expect(siteEn.experience[1].role).toBe('Field Technician');
        expect(sitePt.experience[1].organization).toBe('As serviços');
        expect(siteEn.experience[1].organization).toBe('As services');
        expect(sitePt.experience[1].period).toBe(
            'Janeiro de 2025 — Dezembro de 2025'
        );
        expect(siteEn.experience[1].period).toBe(
            'January 2025 — December 2025'
        );
        expect(sitePt.experience[2].role).toBe('Desenvolvedor Full Stack');
        expect(siteEn.experience[2].role).toBe('Full Stack Developer');
        expect(sitePt.experience[2].organization).toBe('Apis Solutions');
        expect(siteEn.experience[2].organization).toBe('Apis Solutions');

        for (const site of locales) {
            const regulatrack = site.projects.find(
                (p) => p.id === 'regulatrack'
            );
            expect(regulatrack?.tier).toBe('featured');
            expect(regulatrack?.securityControls?.length).toBeGreaterThan(0);
        }
    });

    it('garante que fragmentos de navegação existem no DOM e links não estão vazios', async () => {
        await TestBed.configureTestingModule({
            imports: [HomeComponent, RegulaTrackComponent],
            providers: [provideRouter(routes)],
        }).compileComponents();

        const homeFixture = TestBed.createComponent(HomeComponent);
        homeFixture.detectChanges();
        const homeEl = homeFixture.nativeElement as HTMLElement;

        for (const item of sitePt.nav) {
            expect(homeEl.querySelector(`#${item.fragment}`)).not.toBeNull();
        }
        expect(homeEl.querySelector('#laboratorios')).not.toBeNull();
        expect(homeEl.querySelectorAll('.arch-diagram .arch-node').length).toBe(
            4
        );

        const anchors = Array.from(homeEl.querySelectorAll('a'));
        expect(anchors.length).toBeGreaterThan(0);
        for (const anchor of anchors) {
            const href = anchor.getAttribute('href');
            expect(href).toBeTruthy();
        }

        const caseFixture = TestBed.createComponent(RegulaTrackComponent);
        caseFixture.detectChanges();
        const caseEl = caseFixture.nativeElement as HTMLElement;
        expect(caseEl.querySelectorAll('.arch-diagram .arch-node').length).toBe(
            4
        );
    });
});
