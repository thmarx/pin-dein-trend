import { $hooks } from 'system/hooks.mjs';

const text = (name, title) => ({ type: 'text', name, title });
const description = text('description', 'Teaser');
const seasonalTheme = {
    type: 'select',
    name: 'seasonalTheme',
    title: 'Saisonales Design',
    options: {
        choices: [
            { value: 'auto', label: 'Automatisch nach Kalender' },
            { value: 'fruehling', label: 'Frühling' },
            { value: 'sommer', label: 'Sommer' },
            { value: 'herbst', label: 'Herbst' },
            { value: 'winter', label: 'Winter' },
            { value: 'weihnachten', label: 'Weihnachten' },
            { value: 'ostern', label: 'Ostern' }
        ]
    }
};
const seo = [text('seo.title', 'Meta-Titel'), text('seo.description', 'Meta-Beschreibung')];

$hooks.registerFilter('manager/contentTypes/register', (contentTypes) => {
    contentTypes.registerPageTemplate({
        name: 'Startseite',
        template: 'home.html',
        forms: {
            main: { fields: [description, seasonalTheme, text('featurePath', 'Pfad zum Aufmacher'), text('featureLabel', 'Rubrik des Aufmachers'), ...seo] }
        }
    });

    contentTypes.registerPageTemplate({
        name: 'Magazinartikel',
        template: 'article.html',
        forms: {
            main: {
                fields: [
                    description,
                    seasonalTheme,
                    text('section', 'Pfadsegment der Rubrik'),
                    text('category', 'Name der Rubrik'),
                    { type: 'number', name: 'readTime', title: 'Lesezeit in Minuten', options: { min: 1, max: 60, step: 1 } },
                    { type: 'media', name: 'featuredImage', title: 'Titelbild' },
                    text('imageAlt', 'Alt-Text des Titelbilds'),
                    text('imageCaption', 'Bildunterschrift'),
                    text('featureLine', 'Aufmacher – erste Zeile'),
                    text('featureAccent', 'Aufmacher – hervorgehobene Zeile'),
                    ...seo
                ]
            }
        }
    });

    contentTypes.registerPageTemplate({
        name: 'Magazin- oder Themenübersicht',
        template: 'listing.html',
        forms: {
            main: { fields: [description, seasonalTheme, text('section', 'Pfadsegment der Rubrik'), text('source', 'Quellpfad der Artikel'), ...seo] }
        }
    });

    contentTypes.registerPageTemplate({
        name: 'Jahreszeit',
        template: 'season.html',
        forms: {
            main: {
                fields: [
                    description, seasonalTheme, text('heading', 'Seitenüberschrift'),
                    { type: 'media', name: 'featuredImage', title: 'Titelbild und Kachel' },
                    text('imageAlt', 'Alt-Text des Titelbilds'),
                    ...seo
                ]
            }
        }
    });

    contentTypes.registerPageTemplate({
        name: 'Jahreszeitenübersicht',
        template: 'seasons.html',
        forms: {
            main: { fields: [description, seasonalTheme, ...seo] }
        }
    });

    contentTypes.registerPageTemplate({
        name: 'Standardseite',
        template: 'page.html',
        forms: {
            main: { fields: [description, seasonalTheme, ...seo] }
        }
    });

    return contentTypes;
});
