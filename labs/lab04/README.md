# Lab 04

XML Microformats
Creating an RSS feed for lab assignments.

Used the [RSS 2.0 Specification](https://www.rssboard.org/rss-specification) to create [feed.xml](/iit/feed.xml) and advertised the feed in the site's `<head>`. Filled the feed's channel with required and optional metadata according to 2.0 specifications.

Created a `contact.xml` XML contact card.

- Used `<id>` as a UUID to differentiate between multiple contacts per document. If in the future an assignment asks to add multiple contacts to the document, it is easier to do so.
- Used `<firstName>`, `<lastName>` and `<displayName>` to display full name. The display name chosen is recognized across many platforms as a display name used by myself.
- Used `<email>` with type `school` to define an email address dedicated to school-related work only.
- Used `<address>` with sub-items `<city>`, `<state>`, `<postalCode>` and `<country>` to define a frequently used public address, but not a private address or mailing box. No address may be used publicly to represent myself at this moment.
- Used `<organization>` with sub-items `<company>` and `<jobTitle>` to display a school-related organization I am part of.
- Used `<notes>` to define how the file should be used (restrictive context: this course).
