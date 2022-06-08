## Implementation

This doc has some quick notes on the implementation of Veidt, i.e.
what features are provided, and how are they provided. The core data
models, architecture, etc.

### Architecture

* Browser extension
    * Almost all operation is fully client-side
    * Has a local database modeled as a simple JSON document, not too
      big to just manipulate as a blob
        * Database can be synced to other computers using native
          browser extension sync features where available
        * Import/export also straightforward because it's just JSON
    * Database JSON is organized into a few different top-level
      sections that can be managed relatively independently
        * User preferences - things that the user customizes in the
          extension settings locally
            * Visual styling preferences, accessibility options
            * Notification preferences, which webcomics (if any) to
              subscribe to updates
            * Where to fetch update information from (defaults to my
              server)
        * Cached update information
            * Latest data downloaded from update server
                * List of supported webcomics
                * For each webcomic, selectors/scripts to explain how
                  to style and navigate it
                * For each webcomic, information about when was the
                  last update, and a separately downloadable file with
                  a list of pages and metadata for enhanced navigation
                  and update notifications
                    * Update information can be sparsely populated on
                      client side (no need to fetch it for a comic
                      unless the user actually wants to read that
                      comic)
            * Just another JSON object, along with info about how
              recently it was downloaded
            * User can import their own update information instead, if
              they want
        * User-managed webcomics
            * Navigation information for webcomics the user has
              registered locally
            * Local webcomics do not support update information
    * Webcomics are defined by a basic data model
        * Data model is just a couple of JSON object fields that
          explain to the extension how to navigate through and style
          the webcomic
        * To start out, the language of choice is CSS selectors
            * How to find the "previous page" and "next page" buttons
            * How to tell if you are on the first page and last page
            * How to find the main content (one or more images)
            * How to find the page and chapter names and numbers, if
              applicable
            * Where to find other metadata such as publication date
              and author's commentary for a page or chapter
            * Where are the ads (if applicable)
        * Data model for a webcomic is downloaded from the update
          server by default (avoids need to update extension to get
          support for new webcomics or receive bugfixes)
        * User can also define their own data model for a webcomic
            * This allows local bugfixes, or adding a new webcomic
            * To start out, there is an advanced UI where you can type
              in the relevant CSS selectors and see the elements
              highlighted
            * Next step will be a simplified UI where an interactive
              wizard guides you through defining the relevant
              attributes of the data model and synthesizes the CSS
              selectors by having you click on the right elements on
              the page
            * User has option to submit custom data model as a
              contribution. This will use GitHub OAuth to submit a
              pull request on their behalf.
    * UI implementation: you manually activate the extension by
      clicking on it when you are on the site of a supported webcomic,
      and it restyles the page dynamically
        * Extension does not activate automatically, for the sake of
          security
        * User is not redirected to another page; they are still on
          the original webcomic site, but the DOM is style-reset and
          rearranged, and then the existing elements are synthesized
          into a consistent layout
        * Synthesized layout is designed to be responsive and adapt
          gracefully to all screen sizes
            * For small screen sizes, and for webcomics whose
              graphical style allows it, client-side image processing
              code is run to automatically segment the webcomic page
              into individual panels (by looking for the background
              color used for panel dividing lines) so that the user
              can zoom into individual panels and move between them
        * A variety of keyboard shortcuts are supported by default for
          navigation, and the bindings are customizable
        * Accessibility best practices are followed wherever possible
        * Whether individual UI elements (e.g., author's notes) are
          displayed can be customized on a per-webcomic basis
        * Extension does not take a position on advertisements: they
          are preserved in their existing locations (e.g. banners on
          particular sides of the main panel), and user may use an
          adblocker or not in exactly the same manner as without the
          extension activated
    * Server component is unorthodox: the "update server" is actually
      just a collection of static JSON files (which can be served by
      e.g. GitHub Pages) that is updated from time to time by a cron
      job
        * User can easily point their extension at some other
          community update server (or using more than one in parallel
          is supported)
        * Code to run an update server is intended to be easy to fork
          and run your own copy of (but scraping the same webcomic as
          upstream with the same configuration is discouraged, because
          it increases bandwidth for no reason)
        * The cron job uses the data model for each supported webcomic
          to paginate through them with Selenium and check for updates
        * The existing published JSON update data is used as a
          starting point to avoid having to re-paginate everything
          from scratch; new pages are detected and data models
          embedded in the update data are overwritten with the latest
          versions from code
        * Far future improvement could be to support specifying RSS
          feeds or other notification mechanisms, which would allow
          for triggering the cron job on a specific comic right away
          when there is an update, potentially reducing notification
          latency from ~1 day to only a few minutes
            * Would ideally use serverless implementation on one of
              several popular platforms in order to "listen" on RSS
              feeds without having a persistent server
            * Unclear if this would actually have a good value
              proposition
    * Subscribing to updates is fully client-side
        * User just configures in their local extension preferences
          which webcomics they want to follow, and when they want to
          receive a notification (e.g.: new page, new chapter, 100 new
          pages since last notification)
        * Extension will download update data for subscribed webcomics
          periodically and display a notification if new pages match
          the configured notification condition
        * Notification appearance customizable: display a badge on the
          extension icon, or send a push notification
            * However, SMS or email notifications are out of scope
              because they cannot be accomplished fully from within
              the user's browser
    * There is a meta-page that can be accessed within the extension
      menu that lists supported webcomics
        * This is like a discovery page for webcomics, the same as
          various webcomic hub sites
        * Mostly just a mild convenience, since it's nicer to see a UI
          than to look in the settings for a list of URLs
