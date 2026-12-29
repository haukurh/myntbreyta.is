# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## In progress

### Added

- Refresh cached currency rates in the background on supported browsers. Retry
  failed rate requests when connectivity returns.

### Changed

- Use history.replaceState instead pushState for URL hash update
- Change package manager from yarn to npm

## [v0.10.3] - 2026-11-17

### Changed

- aria-label to icelandic from english for currency selector
- start_url of webmanifest back to absolute url from relative
- Update node version and checkout action in GitHub workflow

## [v0.10.2] - 2026-11-16

### Fixed

- Add sensible timeout to network requests

## [v0.10.1] - 2026-11-16

### Fixed

- Reference to icon-96x96 in html + service worker

## [v0.10.0] - 2026-11-16

### Changed

- Add all static assets to cache during service worker install
- start_url of webmanifest from absolute url to relative
- More debug logging to network requests in service worker

## [v0.9.0] - 2026-11-16

### Changed

- Remove use of navigationPreload in service worker due to issues with safari

## [v0.8.1] - 2026-11-11

### Changed

- Move navigator.onLine check before trying to use preloaded response in service worker

## [v0.8.0] - 2026-11-11

### Added

- Outline to currency selector when focus is via keyboard

### Changed

- Make steps during service worker install run in parallel
- Use error.html from cache in service worker if request fails

### Fixed

- Use cache straight away if navigator is not online

## [v0.7.1] - 2026-11-09

### Added

- Error response for failed fetch via service worker

### Fixed

- Service worker install event so base html + currency rates are stored in cache

## [v0.7.0] - 2026-11-08

### Added

- Support for specifying currency type + value via URL hash
- Redirect user from error page tried to use currency code without hash

## [v0.6.1] - 2026-08-30

### Added

- Currency Albanian lek (ALL)

### Changed

- Update packages + project clean

### Fixed

- Deprecation warning in development server code

## [v0.6.0] - 2026-02-01

### Changed

- Highlight all text in input on focus for better UX

## [v0.5.1] - 2026-01-31

### Fixed

- Header color to span into status bar in iOS

### Changed

- Remove redundant meta tags

## [v0.5.0] - 2026-01-29

### Added

- Theme color meta tag for iOS

### Changed

- Remove complexity when serving cache in service worker

## [v0.4.0] - 2026-01-28

### Fixed

- Fix check if response is available in cache

## [v0.3.0] - 2026-01-28

### Added

- .editorconfig which confirms to prettier format

### Fixed

- Cache logic in service worker
- Lower cache TTL for html files

## [v0.2.0] - 2026-01-28

### Added

- Web manifest + better iOS support
- Svg logo
- Stylelint for linting CSS with recommended config
- Sharp and ico-endec packages for image processing

### Changed

- Build images from svg
- Default development port to 3000
- Switch id selector to kebab-case

## [v0.1.3] - 2024-12-01

### Fixed

- usage of environment variable in deployment workflow

## [v0.1.2] - 2024-12-01

### Added

- noscript message #39
- .env file support
- robots.txt + sitemap.xml for SEO #37
- schema.org markup about web app

### Changed

- Move css+js+ico in subdirectory 'assets'
- Add revision hash to favicon
- Set appropriate cache-control headers for txt + xml files

### Fixed

- support .txt + .xml support to dev server
- favicon reference in error.html

## [v0.1.1] - 2024-11-30

### Fixed

- Currency selector option color in windows + linux #38

## [v0.1.0] - 2024-11-20

### Added

- Info about release procedure

### Changed

- Inline styles in error.html for performance
- Set service worker release version from package.json
- Allow up 6 fractional points on user input
- Set foreign base unit to 1 at currency selection for better UX

### Fixed

- Allow empty string + comma on user input
- Resolving error.html in dev server

## [v0.0.17] - 2024-11-17

### Changed

- Increase s-maxage in cache-control header for HTML
- Rename 404.html to error.html

## [v0.0.16] - 2024-08-02

### Added

- Currencies CHF & CZK

### Changed

- Remove userSelectedCurrencies from local storage and only use popular list

### Fixed

- Add missing description for currency PLN

## [v0.0.15] - 2024-08-02

### Added

- More currencies; DKK, NOK & PLN

## [v0.0.14] - 2024-05-07

### Added

- Favicon
- Arrow to currency selector #4
- Keywords meta tag like it's 2002
- 404 page

### Changed

- Visible border color to currency input

### Fixed

- Currency description in label

## [v0.0.13] - 2024-05-05

### Added

- Development server
- Revision hash to assets filenames for cache bursting
- Clear browser cache on service worker install
- Set 's-maxage' to week in cache-control on HTML documents

### Changed

- Gulpfile to ECMAscript module + refactor
- Switch out basic gulp packages for "in-house" logic
- Cache strategy to stale-while-revalidate except for objects with 'expires' header

### Fixed

- Yarn script name of prettier script
- Only cache 'OK' GET responses

## [v0.0.12] - 2024-04-23

### Added

- Added prettier to project for code formatting
- Meta description to project for SEO

### Changed

- Theme color, because of color contrast
- Display app name in header
- actions in GitHub workflow
- Page title to app name
- Default currency from 'AUD' to 'EUR'

### Fixed

- Input overflow on Android #35

## [v0.0.11] - 2024-04-16

### Added

- Have service worker honor 'expires' headers from origin
- Create a custom cache store for each app version

### Removed

- Logic within app storing currency rates, now everything relies on browser cache

## [v0.0.10] - 2024-04-13

### Added

### Changed

- Renamed project to myntbreyta.is

### Removed

- Settings page, which broke after currency json restructure

### Fixed

- Cache times for static files, set cache to 1 year
- Currency select/calc logic after json restructure

## [v0.0.9] - 2023-08-30

### Added

- This changelog (#29)
- Number format preference to settings (#28)

### Changed

- App language (#26)

### Fixed

- Input box CSS for better UX (#24)
- GitHub workflow, prevent deployment from deleting currency rates (#21)

## [v0.0.8] - 2023-08-26

### Changed

- Updated GitHub workflow
- Simplified form input for better native support, e.g. paste (#18)

### Removed

- Dark mode support

## [v0.0.7] - 2022-12-25

### Added

- App reset functionality under Settings

### Fixed

- Service worker caching for currency rates (#17)

## [v0.0.6] - 2022-07-29

### Added

- Show dates of currency rates in app (#1)
- Preload all static assets (#5)
- Service worker, with offline + cache support (#2)

## [v0.0.5] - 2022-07-23

### Changed

- Currency number formatting, use browser Intl API to format

### Fixed

- Site height in mobile

## [v0.0.4] - 2022-07-23

### Added

- Document direction
- Settings page

### Fixed

- Currency data

### Changed

- Moved Js/CSS to their own files + update build system

## [v0.0.3] - 2022-07-21

### Added

- Description to currency input
- Pattern to validate form input

### Fixed

- Prevent mobile scroll on input focus
- JavaScript if input is NaN

## [v0.0.2] - 2022-07-21

### Changed

- Default currency value

### Fixed

- CloudFront invalidation step in GitHub workflow
- Site min-height for mobile devices

## [v0.0.1] - 2022-07-21

### Added

- README about project
- Currency conversion
- Mobile friendly HTML/CSS
- Gulp build system to minify static files
- Functionality to fetch latest currency rates
- GitHub workflow to deploy web app
