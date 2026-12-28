const path = require("path");
const pluginRss = require("@11ty/eleventy-plugin-rss");
const xmlEscape = require('xml-escape');

module.exports = function(eleventyConfig) {
  eleventyConfig.addPlugin(pluginRss);
  
  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/transcripts/*.vtt");
  eleventyConfig.addWatchTarget("src/transcripts/");
  
  // Define episodes collection
  eleventyConfig.addCollection("episodes", function(collection) {
    return collection.getFilteredByGlob("src/episodes/*.md").map(item => {
      // Create permalink using the date from front matter
      const date = new Date(item.data.date);
      const dateStr = date.toISOString().split('T')[0]; // YYYY-MM-DD
      item.data.permalink = `/episodes/${dateStr}-${item.fileSlug}/index.html`;
      return item;
    });
  });

  // Add date filter
  eleventyConfig.addFilter("date", function(date) {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'America/Chicago'
    });
  });

  // Audio filename without .mp3, which is also the name of the episode's transcript
  eleventyConfig.addFilter("audioSlug", function(audioUrl) {
    if (!audioUrl) return '';
    return path.basename(decodeURIComponent(new URL(audioUrl).pathname), ".mp3");
  });

  // Format seconds as m:ss or h:mm:ss
  eleventyConfig.addFilter("timestamp", function(seconds) {
    const total = Math.floor(seconds);
    const pad = n => String(n).padStart(2, "0");
    const h = Math.floor(total / 3600), m = Math.floor(total / 60) % 60, s = total % 60;
    return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
  });

  // Add XML escape filter using xml-escape package
  eleventyConfig.addFilter("xmlEscape", function(str) {
    if (!str) return '';
    return xmlEscape(str);
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts"
    }
  };
}; 