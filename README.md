# Mill City Hall Website

https://github.com/jessemortenson/millcityhall-web/

## Podcast directory links:

* [Spotify](https://open.spotify.com/show/6rB7OlATxGs4L74g02ua2W)
* [Apple Podcasts](https://podcasts.apple.com/us/podcast/mill-city-hall-minneapolis-politics-slightly-ground-down/id1821336986)
* [iHeartRadio](https://iheart.com/podcast/281876164/)
* [Amazon Music](https://music.amazon.com/podcasts/70223386-21f0-4e1f-89bc-aa79da116180/mill-city-hall-minneapolis-politics-slightly-ground-down)

## Local dev

* Serve locally: `npm run serve`

## Deploy

Uses github pages and a github actions workflow to build. Simply push to `main`

## Preparing episode audio

Run this on the exported mp3 before uploading and transcribing it:

```
ffmpeg -i in.mp3 -map 0 -c copy -write_xing 1 out.mp3
```

It adds a header with the exact length, without re-encoding. Without it, players guess where to jump to, and
transcript timestamps can play from the wrong spot (17 seconds late near the end of a 2-hour episode).

Give the output the episode's final filename, then use that same file for the upload, the transcript, and the
episode's `audioFileSize` and `duration`.

## Transcripts

`src/transcripts/` is generated from the podcast-promoter repo with
`uv run scripts/transcribe.py publish <slug>`. The files are matched to an episode by the filename in its
`audioUrl`, and add a transcript to the episode page and the feed. To correct one, edit it in podcast-promoter
and publish it again.

## Podcast feed validation and reference

* [Cast Feed Validator](https://www.castfeedvalidator.com/validate.php?url=https://millcityhall.com/feed.xml)
* [Podbase.pb validator](https://podba.se/validate/?url=https://millcityhall.com/feed.xml)
* [Apple Podcast Categories](https://podcasters.apple.com/support/1691-apple-podcasts-categories)
* [Apple Podcast Requirements](https://podcasters.apple.com/support/823-podcast-requirements)
* [Apple Podcaster's guide to RSS](https://help.apple.com/itc/podcasts_connect/#/itcb54353390)
* [Apple Validate Your Podcast guide](https://podcasters.apple.com/support/829-validate-your-podcast)

## Licensing

Rights reserved 2025 to Cam Gordon and Jesse Mortenson. 

Credit to https://nathangathright.github.io/podcast-badges/ for podcast badges used, thanks!

