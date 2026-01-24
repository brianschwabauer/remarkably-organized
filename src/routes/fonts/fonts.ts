export const fonts = [
	{
		name: 'Abril Fatface',
		size: 26.24,
		boldWeight: 400,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
        name: 'Acme',
        size: 29.44,
        boldWeight: 800,
        normalWeight: 400,
        lightWeight: 400
    },
	{
        name: 'Anton',
        size: 28.16,
        boldWeight: 600,
        normalWeight: 400,
        lightWeight: 400
    },
	{
		name: 'Bebas Neue',
		size: 36.8,
		boldWeight: 400,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
        name: 'Caveat',
        size: 36.16,
        boldWeight: 700,
        normalWeight: 700,
        lightWeight: 400
    },
	{
		name: 'Caveat Brush',
		size: 34.24,
		boldWeight: 600,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
		name: 'Dancing Script',
		size: 32,
		boldWeight: 600,
		normalWeight: 600,
		lightWeight: 600,
	},
	{
		name: 'DM Serif Display',
		size: 27.2,
		boldWeight: 600,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
		name: 'Indie Flower',
		size: 29.76,
		boldWeight: 600,
		normalWeight: 600,
		lightWeight: 400,
	},
	{
		name: 'Just Another Hand',
		size: 44.8,
		boldWeight: 600,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
		name: 'Lilita One',
		size: 27.2,
		boldWeight: 400,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
        name: 'Lobster',
        size: 29.44,
        boldWeight: 600,
        normalWeight: 400,
        lightWeight: 400
    },
	{
		name: 'Montserrat',
		size: 24.64,
		boldWeight: 600,
		normalWeight: 400,
		lightWeight: 300,
	},
	{
		name: 'Pacifico',
		size: 27.84,
		boldWeight: 600,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
		name: 'Permanent Marker',
		size: 26.56,
		boldWeight: 400,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
		name: 'Playfair Display',
		size: 26.88,
		boldWeight: 700,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
        name: 'Poppins',
        size: 24,
        boldWeight: 700,
        normalWeight: 400,
        lightWeight: 300
    },
	{
		name: 'PT Serif',
		size: 26.88,
		boldWeight: 600,
		normalWeight: 400,
		lightWeight: 400,
	},
	{
        name: 'Rancho',
        size: 36.8,
        boldWeight: 600,
        normalWeight: 400,
        lightWeight: 400
    },
	{
        name: 'Roboto',
        size: 26.24,
        boldWeight: 600,
        normalWeight: 400,
        lightWeight: 300
    },
	{
		name: 'Roboto Condensed',
		size: 29.76,
		boldWeight: 600,
		normalWeight: 400,
		lightWeight: 300,
	},
	{
		name: 'Roboto Slab',
		size: 25.6,
		boldWeight: 600,
		normalWeight: 400,
		lightWeight: 300,
	},
	{
        name: 'Satisfy',
        size: 32,
        boldWeight: 600,
        normalWeight: 400,
        lightWeight: 400
    },
	{
		name: 'Shadows Into Light Two',
		size: 32,
		boldWeight: 600,
		normalWeight: 600,
		lightWeight: 400,
	},
];
export function getGoogleFontURL(fonts: string[]) {
	return `https://fonts.googleapis.com/css2?display=swap&${new URLSearchParams(
		Array.from(
			new Set(
				fonts.map((font) => ['family', `${font}:wght@100;200;300;400;500;600;700`]),
			),
		),
	).toString()}`;
}

export function getFontInfo(fontName: string) {
	return fonts.find((font) => font.name === fontName);
}
