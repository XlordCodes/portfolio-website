const basePath = process.env.SITE_BASE_PATH ?? '/portfolio-website';
export default {
  poweredByHeader: false,
  output: 'export',
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_SITE_BASE_PATH: basePath },
};
