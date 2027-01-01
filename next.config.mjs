/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  htmlLimitedBots:
    /[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|meta-externalagent|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|TelegramBot|Instagram|SkypeUriPreview|Signal|Viber|Yeti|googleweblight|curl/i,
};

export default nextConfig;