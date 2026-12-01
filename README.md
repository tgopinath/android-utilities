# Android Utilities: portfolio assets

Portfolio-side assets for the six native Android apps in `~/Documents/android-utility-portfolio`
(Kotlin, Jetpack Compose, Hilt, Room). The app source lives there and is not published; this folder
only holds what the portfolio shows.

- `prototype/apps.html` — the viewer page: each app's tools, how far it has been checked, its APK.
- `prototype/icons/<module>.svg` — the real launcher icons, converted by `tools/make-icons.mjs`
  from each app's `ic_launcher_foreground.xml` and brand colour.
- `tools/add-to-portfolio.mjs` — adds the card, viewer entries and Android-section rows to a portfolio index.html.

APKs: debug builds (`./gradlew :apps:<module>:assembleDebug`), uploaded as `<module>.apk` to the
`android-utilities-v1.0.0` release of `tgopinath/Portfolio`. Release builds are unsigned (no keystore yet).
The portfolio copy is `prototypes/android-utilities` (synced by the portfolio's `tools/sync.mjs`).
