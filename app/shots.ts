const basePath = `${process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? '/portfolio-website'}`;

export const shotUrl = (file: string) => `${basePath}/shots/${file}`;
