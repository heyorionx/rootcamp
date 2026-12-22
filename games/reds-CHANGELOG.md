# Red's Way Home: Changelog

Newest first. Version shows at the bottom of the screen in dev mode (`?dev`) and on the title screen. Version 2.0 is the first release built from the TEST10 file (`reds_v6_OPTIMIZED_TEST10_forest_2026-12-19.html`).

Reading this file: everything from v2.0 down to "Before 2.0, in order" was rebuilt on 2026-12-21 from the project notes, handoff docs and the past work sessions, because the 0.3.x entries stopped at 0.3.16 while the game kept changing in many separate files. Dates are the day each change was made. Layout checks were done in headless Chrome and the Safari (WebKit) engine at 440x736, the Safari size with the toolbar showing.

## v2.3 (2026-12-22)

Version bumped from 2.2 to 2.3 (`RWH_VERSION`, `version.json`). Tested in headless Chrome and the Safari (WebKit) engine at 440x736 unless it says otherwise. Boss levels not touched.

**Run cycle and forest scroll**
- **Every normal list now starts with Red and the wolf running and the forest scrolling.** The five 3-step lists (the basic scanning steps, building a Trojan, the malware removal steps, DoS preparation, certificate attacks) were put in a "short list" mode that hid the forest scroll and held the wolf in its idle pose from the first frame, so they started with Red running past a still forest and a waiting wolf. The mode is removed (the two CSS rules that used the `rc3` track class). Grandma still comes into view when 2 steps are left, and the run, the scroll and the wolf slow down and stop together then, as before. On 3-step lists that happens after the first correct tap.
- Checked all 26 normal lists, fresh and played back to back, in Chrome and WebKit: every one starts with scroll, Red run and wolf run all going. `scan3` and `tcp4` were also played tap by tap.

## v2.2 (2026-12-21)

Version bumped from 2.1 to 2.2 (`RWH_VERSION`, `version.json`). Tested in headless Chrome and the Safari (WebKit) engine at 440x736 unless it says otherwise.

**Boss Level Ahead card**
- **No more shifting when the card opens.** The card first painted with plain text buttons and an unloaded step badge, then swapped to the image buttons about 0.1 to 0.2 s later, which changed its height and nudged Menu, the gear and Sound by about 3 px. The card now stays hidden until its images and buttons are final, then appears already in place. The top-bar buttons are placed correctly as the page loads, and the card images are pre-decoded at startup. Checked frame by frame on 8 boss lists in Chrome and WebKit: zero changes once the card is visible. The card appears after about 0.1 to 0.2 s.

**Word cards ("What each word means")**
- **Word pills line up at the top of every card.** On a one-line card the pill sat lower than on its two-line neighbor. Fixed for all lists and both day and boss cards.
- **3-word lists use the 2-column box layout.** Lists with 3 words (basic scanning steps, Trojan, malware removal, DoS preparation) now show 2 boxes plus 1 wide box, like the longer lists. The malware pen test pages 1 to 3 were checked too.

**Chrome desktop view**
- **Main menu fills the phone frame.** It was letterboxed (dark bars top and bottom) while Settings filled the frame, so the menu looked like it moved after Delete all and a reload. The thin line across the top of the "Lists from Ch 7-15" card is gone too.
- **Delete all dialog scrollbar hidden.** A scrollbar flashed on the dialog in Chrome.

**Art**
- **Sword speck removed** from the new tumble strip (a few stray pixels near the blade).

## v2.1 (2026-12-21)

Version bumped from 2.0 to 2.1 (`RWH_VERSION`, `version.json`). Tested in headless Chrome and the Safari (WebKit) engine at 440x736 unless it says otherwise.

**Boss stage**
- **Dragon walks to Red on a boss loss.** The new 8-frame walk strip (supplied art, compressed to webp q80, real alpha) is in. The dragon now glides across the stage to stand next to Red while the walk frames play, then the Dragon Wins card appears about a second later (it waits for him to arrive; was 700 ms after the loss, now 1850 ms). The glide is a keyframe animation on `translate`: the first version used a `left` transition that the Safari engine skipped, so the dragon jumped next to Red and walked in place at the end.
- **Red's last frame is dizzy and charred.** On a boss loss Red now holds the final dizzy frame of the tumble strip instead of looping the sleeping frames.
- **New tumble strip.** Supplied art with the sword in Red's hand in frame 1 (the old frame 1 had no sword). Fitted to the same 1500x245 strip, 5 frames, at the old frame positions, webp q80, real alpha. The yellow "!" dashes in frame 1 and the yellow triangles in frame 4 were removed on request.
- **New boss background with sway.** A supplied base forest (trunks, moon, mountains, ground, fireflies) replaces the old boss background, and four supplied transparent layers sit on top and move gently: canopy leaves (swing from the top edge), mid bushes, front plants, and a few falling leaves (about 70% size, slow fade). Layers sit behind Red and the dragon and darken with the stage on a boss loss. Reduce Motion turns the sway off.
- **Front plants cleared from the path.** The front plant layer sits lower, and its left half (the big left plant and the middle plant group) is hidden, so nothing stands where Red walks.
- **Floor no longer scrolls on boss levels.** A copy of the ground that slid sideways while Red ran was switched off. Red and the dragon do all the moving.
- **Lavender dragon.** The two purple dragons (malware pen test, web app methodology) are now a pastel lavender (hue 265, saturation 0.6, lightness 1.3, the same per-boss color settings as before) so they stand out from the purple forest.

**Buttons and result cards**
- **New Leave button art** (supplied, webp q80, 20 KB), taller and a little wider than Try again so it is easier to tap. The card still reflows with nothing touching.
- **Say it letters.** The first letter of each word is now the same size as the rest in normal play (it was 1.12em) and keeps its brown bold color. Boss mode is unchanged.

**Gameplay**
- **Heart Tonic button removed.** With one heart left the tappable Heart Tonic button no longer shows. The refill is automatic: two right answers in a row use the tonic, one per game, same hint line as before. The refill code itself was not changed, and I could not replay the refill in the test browser.
- **Scoring rebalanced.** Replays only add points to your total when they beat your best score on that list. Each wrong tap costs 25 points (never below 0). The streak bonus is capped at +30 per step. The no-hint bonus is +100 (was +200) and a new Flawless bonus of +100 is paid for no hints and no wrong taps, so a perfect run still earns the same extra 200. The win card lists Flawless and Wrong taps rows and a note when a replay adds nothing. Hint costs and boss levels (which add nothing to your total) are unchanged. Existing best scores were set under the old scoring and stay as they were.

**Desktop Chrome**
- **Version pill.** It sits bottom center inside the rounded phone frame instead of being clipped at the corner.
- **Collection menu.** In desktop Chrome the Collection page sized itself from the browser window instead of the 440 px phone frame, so the tabs and cards ran off to the right. It now sizes from the frame (checked at three window sizes). Phone layout is unchanged.

## v2.0 (2026-12-21)

Version bumped from 1.0.1 to 2.0 (`RWH_VERSION`, `version.json`). Includes every change listed below.

New in the last two days of this release (Dec 20 to 21):

- **Collection frame (Badges / Trophies / Boss), rebuilt from Gina's new full-frame art.** The tabs now sit flush in a rounded gold frame with green hearts on all four corners. The old header strips, side pieces, corner brackets and separate heart sprites are gone, so nothing pokes out at the Boss tab and no seams show. Built per tab from three supplied images (Badges selected, Trophies selected, Boss selected): header slice, stretched side rails, bottom slice and a cream fill sampled from the art. Tap areas, the tab bounce, scrolling, the info button and the progress bar are unchanged. Checked in the Safari engine at 440x736, including scrolled. Caveat: the three supplied images differ slightly in scale, so each is aligned by its inner panel and the bottom hearts differ a few percent in size between tabs.
- **New menu frame on Potions, Puzzles, How to Play and the Round card on the home screen.** One new supplied frame image (rounded gold frame, hearts on all four corners) replaces the old gold frame and the four separate corner sprites on those four menus. It is cut into a 9-slice border image, so the corners are never stretched. Text, buttons and layout are unchanged. Settings and the purple boss screens keep their own frames on purpose.
- **Boss Level Ahead step buttons.** The "12 steps" badge now has matching "6 steps", "7 steps", "8 steps", "9 steps" and "10 steps" badges from a new supplied sheet (cut apart, scaled to the same size as the 12 steps badge, webp q80, real transparent corners). Each boss shows its own: 6 (wireless pen test), 7 (cloud, web server), 8 (web app pen test), 9 (web server pen test), 10 (web app methodology), 12 (malware pen test). The old text pill remains only as a fallback.
- **Boss banner seams.** Dragon Slayed, Dragon Wins and Paused banners reworked so the gold pillars meet the card with no dark line or fade, using the new supplied banner art (Dec 20 to 21). The 6th boss banner (dragon header on the boss card) still needs new art.
- **Result cards.** Normal and boss result cards share one layout with minimal borders. "What each word means" keeps its two-column layout. The first letter of each memory-saying word is bold in normal play as well, a little smaller than in boss mode (1.12em).

## Dec 19 to 20 (TEST8, TEST9, TEST10)

Gina's graphics edits were made on TEST7 and everything below was built on top of her file, so nothing she changed was overwritten.

**Animation and speed**
- Smoother play on iPhone: the large animation strips are converted from inline data strings to blob URLs when the game loads. Pixel-identical output; removes the per-frame stall that came from re-reading megabytes of inline data every frame.
- Faster wolf ("Fastest" setting chosen from the lab): snap 0.28 s, pounce 0.28 s, lose leap 0.35 s, wrong-tap approach 0.4 s, Caught pounce 0.9 s. Does not apply to winning, finishing or boss levels.
- New Grandma shocked strip (supplied art, both arms visible), fitted to 868x256 with 4 frames. Replaces the old scared strip.
- Win animation: Red's leap hands over to the hug at about 89% of the arc, then the hug plays with the new supplied catch frame between hug frames 2 and 3 ("variant L"). Used only on parts with no question card (part 1 of a two-part puzzle, parts 1 and 2 of a three-part puzzle). Single-part puzzles and last parts keep the original leap, land, question card, hug. The win card now appears 0.65 s sooner on those parts (finish delay 1250 ms to 600 ms).
- Moving forest: the scenery scrolls only while Red runs. It stops when Red is hit, when Grandma comes into view, and when she is caught or wins. No scrolling on 3-piece puzzles or boss levels. A supplied forest background with a clear path replaced the old one.
- Red, the wolf and Grandma sit about 11% of the stage height lower on the dirt path (normal levels only).
- Grandma appears when 2 steps are left (based on the puzzle length) instead of sliding in from the first step. "Always visible" was tried and rejected because it looked like she was walking backwards.
- The wolf holds its crouch pose while Red is down instead of running in place.
- Fall animation changes were skipped.

**Boss stage**
- The dragon is now built from three new supplied animation sheets, wired into the boss stage, and recolored per boss with CSS hue shifts (no extra art). No dragon claws on frames.
- Dragon Wins card: swiping between the cards was janky. Rebuilt as one persistent track that follows the finger, with a 250 to 300 ms settle, a cancel-return and a fixed viewport. Tested with slow, fast, partial and cancelled swipes in both directions.
- Perfect Run results use the same swipe.
- Five new dragon banners (compressed to webp q80, alpha kept) replaced the old ones everywhere, including the feet banners for Slayed, Wins and Paused.

**Settings**
- Settings page redesigned to match the supplied mockup: new title ribbon, one "Save and restore" card, restyled nav row that sits in exactly the same spot as the main menu's, polished spacing, and a restyled delete confirmation. The settings gear button was left in its original blue.

**Dev menu (`?dev`)**
- One tabbed dev menu: tests, Measure (inside it), an isolated character stage (dragon, Red, Grandma, wolf) and a normal-mode tester. Replaces the separate pill, Dragon lab and old Debug Lab buttons.

**Collection**
- Collection tabs cut from the supplied header sheet into separate webp pieces and wired with the bounce animation on the selected tab only (published as v=57, then refined on Dec 20). The odd gold-rail line near the Boss tab and the other end of the rail was smoothed out of the three header images.

## Dec 18 (TEST7, approved build)

- TEST7 (`reds_v6_OPTIMIZED_TEST7_skipboss_2026-12-18.html`) approved by Gina as the reference build. It is kept untouched and every later build starts from it.
- Full audit of the game (Dec 18): no code changes, findings recorded in the project notes.

## Dec 17 to 18 (slim103 to slim109, v1.0.1 stays on screen)

- slim103: the Skip the boss tap area no longer covers Fight the boss.
- slim104: Try again is back on perfect last parts, so every result card has it. The scene no longer starts small and grows (fitted before the first paint, row gaps closed). Bigger padding in the answer chips.
- slim105: a skipped list goes to the end of the round, so every list shows once before any repeats.
- slim106: fixed scene size on every list (no thin strip, no jump at the win), answer-pill text padding grows with the number of lines, same starting position for Red every time, win state is timed to the leap landing (no midair freeze), the Wireless list is split into two parts ("Find it and break in", "Check and report") plus a gold boss, and rounds are counted by lists completed ("X of 26 lists completed", plus a "Which lists are done?" checklist).
- slim107 to slim109: win and lose animation timing work and the reunion fixes above (kept in the project notes).

## Dec 15 to 17 (slim to slim105: cleanup and rebuild)

- Original game backed up (32.3 MB, 665 embedded images) before any change.
- File cut from 32.3 MB to about 11 MB: about 432 unused images removed, large images re-encoded, duplicates removed.
- About 150 stacked patch layers merged into one fixed-frame sprite system (`rcsprite`).
- Character animation sheets removed twice so new ones could be drawn from scratch; new strips supplied for Red, the wolf and Grandma, plus Warrior Red and a new red storybook dragon for boss mode.
- Extra frame bottoms swapped for one cream and one purple; neon pills removed; blank button art with code-drawn labels added; Play again and Got it replaced by Try again and OK.
- Fixed a real crash: blank screen after Part 2 of a two-part list.
- Result cards (Dragon Slayed, Dragon Wins, Time's Up, Boss Level Ahead, Paused, Choose Your Boss, normal win and lose cards) cut from Gina's full-card art. The boss clock is 5 seconds a step.
- Win scene: Red runs, crouches and jumps, is in the air at the "What was this list for?" question, then lands in Grandma's arms with hearts. Lose scene: the wolf pounces on Red and she stays the same size. Animation speeds tuned.
- Freeze banner, hint button position and a tap problem (last card needing two taps) fixed.
- Boss hearts are shiny orange with a copper outline; other hearts have gold trim.
- Memory sayings rewritten for the Chapter 12 to 15 lists so the key words match the step openers. Each saying was approved by Gina one at a time (examples: Mutts Wag Eagerly Upstairs, Cops Inspect Papers Upfront, Dogs Always Bark Under Every Roof, Pirates Dodge Rain, Fishermen Walk Along. Lines Plunge Slowly. Is Big Dinner Coming?).

## Before 2.0, in order (Dec 4 to 14)

- Chapter 12 to 15 order lists added (Ch 12: 5, Ch 13: 4, Ch 14: 3, Ch 15: 2) from Gina's slides and textbook only.
- Any list with two or more parts became a Boss level with per-part hints, then a hint-free full-list boss, reached from the new "Choose your boss" picker (six bosses). One different dragon per long list.
- "Heart Tonic" is the in-game heart refill (1 per play, separate counter, gold art). "Potions" belong only to the site pet; the game shares the site's potion basket (1 potion per rolling 24 hours, boss gives 2 outside the limit).
- Back button goes to the game's own menu mid-play and back to the Rootcamp Games tab from the start screen.
- Boss win and lose animations rebuilt from freshly supplied sprite sheets after frame jitter was traced to misaligned frames.
- Fixed a "BOSS LEVEL" ribbon overlapping the hearts on short phone screens.
- Tap-to-refresh when a newer `version.json` is on the server (`RWH_VERSION` is compared on load).
- Game moved into the Rootcamp site library (`games` folder) with illustrated card, search and shared potion count.
- Version label changed to 1.0.1.

## v0.3.16 and earlier (2026-12-02 to 2026-12-05)

These are the original entries, unchanged.

## v0.3.14 (needs commit = yes)

- Win and loss close-ups checked on all 12 playable puzzles at two phone heights. On short strips (puzzles with many steps, like the 12-step pen test) the close-up is a bit stronger so Red, Grandma and the wolf are not tiny; taller strips keep the gentler zoom.

- Loss close-up is now the same gentle zoom on every puzzle and phone height (tall phones were zooming almost twice as far and cutting Red and the wolf off).

- Close-ups pulled back so Red, the wolf, Grandma and the dragon are no longer cut off (tall phones use a gentler close-up on the loss).

- Boss win and Boss loss now get the same close-up on the characters (frame stays the same size).
- Boss parts 2 and 3 are playable again on a phone. The finished steps from earlier parts each took a full-width row and pushed the answer cards off the bottom of the screen (part 3 of The malware pen test, 12 steps). In the compact layout those earlier steps now sit two to a row and are smaller, so all the answer cards show with room to spare.
- Smaller phones (short screens, under about 700px tall): in lists of 6 or more steps, the finished steps now sit three to a row like Boss mode, empty steps are slimmer, and the answer cards sit two to a row, so the cards fit on screen. On the very smallest screens the first step of a 5-card part can still need a small scroll.
- Normal win and Normal loss now both do the close-up on the animated characters (Red and Grandma on the win, Red and the wolf on the loss), on every phone height. Before, the loss never zoomed and the win skipped it on some puzzles. The strip frame keeps its size; only the picture inside zooms in. Tall screens that have room still use the bigger frame zoom. Boss endings are unchanged.
- Version label set to 0.3.14b4 (also in version.json) so a test build can be recognised on the phone.

- Normal loss: Red no longer pops big and then shrinks during the chase. Loss sheet frames 1 to 3 (Red scared, Red with the wolf, Red looking back) were redrawn with new art from Gina and sized to match frame 4. The blue sweat drops and yellow spark lines are gone from the whole loss sheet (no new art, just those floating marks removed); the rest of frames 4 to 10 is unchanged. The old sheet had Red about 25% bigger in frame 1 than in frame 4.
- Normal win (Firewall perfect win etc.) on a short phone screen: the forest strip no longer zooms past its frame, so the top of the art is no longer cropped and the scene no longer looks stretched; the scenery now glides to the win spot instead of jumping.

- Smoother win/lose and boss animations (speed fix, nothing looks different): a new list is now fitted the moment it is drawn, so the scene no longer paints big and jumps up about 50 px a split second later (Play again / Next list). Three background checks that kept the phone busy now run only when something changes: the answer-card fit script (it ran every frame and woke itself up), the bottom-corner version stamp (it added and removed a hidden test box every 0.4 s), and the answer-wrap check (it ran every 0.15 s). Measured in desktop Chrome on the six dev endings: slow frames went from 11-31% to 5-20% and long stalls from 132 to 70. Still there, unchanged: in Boss Mode the scene grows about 50 px when a new part starts.

- Boss Level Ahead: 12 steps and 1:30 badges brought much closer together (still centered, not touching).

- Boss Level Ahead: 12 steps and 1:30 badges moved a little closer together (still centered, not touching the border or each other). Not now nudged up again, leaving a thin gap under Start now.

- Boss Level Ahead: the 12 steps and 1:30 badges are slightly smaller and moved in so they no longer touch the gold border or each other. Not now sits a little closer under Start now (small gap kept between them).

- Main menu: removed the dragon-count number badge from the Boss Battle button.

- Fixed double Back arrows on Trophies/Badges/Boss and Settings: the main menu's top buttons no longer show through underneath. Settings Back now sits in exactly the same spot as on the main menu, so switching between them no longer shifts the navigation.

- Normal play: **Skip list** button moved from the bottom-right corner to sit directly under the answer cards, right-aligned with them, about 24px below the last answer. It now flows with the answers (no fixed bottom position), so it follows the last card when answers wrap or the count changes. Same olive fill, gold outline, cream label, arrow icon, size and skip behavior.
- Boss Level Ahead screen rebuilt to the new layout: the supplied blank card art (header, plaque and claw footer kept at natural proportions, middle section stretches), brought up under the Back, Settings and Sound buttons, and sized to match the Dragon Wins card at the same screen size. Order: "12 steps" and "1:30" badge images side by side, three live-text rules (no hints or power-ups; 3 hearts; no wrong taps and under 1:30 earns 2 potions, with "Once every 24 hours." kept visible), "Try it as often as you like.", then a wide Start now button and a smaller Not now button above the claws. The old "All 12 steps in 1 minute 30 seconds" row is removed. Same start and dismiss handlers. On short screens the card scrolls so the full rules and both buttons stay reachable at a readable size (about 13.5 px or larger text).
- Collection screen: Badges, Trophies and Boss now share one board height (the taller of Badges and Boss); Trophies scrolls inside it instead of running long. Boss card adds a lifetime "Dragons slain: N" line (total across all bosses, shown once you have slain a dragon).
- Collection screen: the parchment board now fits its content instead of stretching to the bottom, so there is no big empty area under the badges. Boss and Trophies keep full height when they need it and scroll, so nothing is cut off (checked with the boss earned and not earned).
- Collection screen (Badges, Trophies, Boss): same top controls as the main menu and play screens (Back left; Help, Settings, Sound right, same spots, same blue gear and sound-state art). Help opens the existing game help, Settings opens the existing settings page; closing either returns to the same tab and scroll position. The title banner is removed so the tabs sit right under the controls and the cards get the space; the grid scrolls on short phones and the last row stays reachable. The small info button stays by the earned count.
- Boss Level Ahead screen: Settings and Sound buttons are back in the top bar, in the same spots as the main menu (Back on the left, Settings and Sound on the right).
- Boss warning screen (Back arrow, Not now) and the in-game Back arrow: the main menu no longer re-sizes in view when you return to it. The fade now waits until the menu's title, card, buttons and chips stop moving, then lifts.
- First open of the game: the main menu no longer shows small and then snaps to full size. A dark cover stays up until the layout settles, then fades out.
- Screen fades (menu to Boss Level Ahead, Start the game, Start the boss): the fade now also waits for the screen to stop re-sizing before it lifts, so the Boss Level Ahead box no longer grows after you can see it.
- Boss tab: small drop shadow on Fight the boss / Play again. Skip list border is thicker so the gold shows.
- Normal play: Skip list button fill now matches the grass background (border and drop shadow kept).
- Puzzle play screens: new forest background (Normal) and night background (Boss). The track where Red moves is unchanged; result cards keep their old backdrop.
- Top nav buttons (back, how to play / pause, settings, sound) now sit in the same spot and at the same 52px size on the main menu, Normal and Boss play, result cards and the Rewards page.
- Boss tab: Fight the boss button nudged up under the requirement text.
- Rewards tabs: removed the big lock icons on locked badges/trophies/boss dragon (small lock by Locked stays); View details sits closer under the boss button.
- Boss tab (Rewards): new purple Fight the boss and Play again button art (gold edge, faint drop shadow).
- Parts with fewer than 4 steps (Part 3) can no longer end on Caught; a failed run ends on You made it. Empty reward row collapsed on cards with no new badge.
- Rewards detail popup: removed the big lock on the art; the small lock next to Locked stays.
- Badge / trophy / boss trophy detail popup: tap anywhere closes it, with a small "Tap anywhere to close" line at the bottom.
- Normal 3rd-step end card: new Fight the boss button art; Try again hidden on a perfect run so Skip the boss sits under it.
- Swipe hint text nudged down away from the dots on all result cards.
- New Skip the boss button art; fits the three-button column with no scrolling on iPhone.
- Version label moved to top-center (small, faint) so it never covers cards.
- Compare order centered; badge/trophy moved up under the score.
- Normal win / loss / perfect cards now use the same layout as the Boss cards: one box at a time (What each word means first, Say it on a swipe), page dots with a centered "Swipe for Say it" hint, Compare order under the banner, buttons that stay in the same place when you swipe, and the whole card scaled to fit so nothing scrolls. Stars, score line and the new badge / trophy button share the top of the panel (the badge sits to the right of the stars and still opens the "You earned" popup). Last-part cards keep their Next / Try again / Skip the boss buttons. Scoring, potions, rewards and the buttons' actions are untouched.
- New banner art for all six cards: Perfect Run, You Made It and Caught (Normal), Dragon Slayed, Dragon Wins and Time's Up (Boss). Each is cut into top, middle and bottom pieces so the frame stretches without distortion on every phone height; the Boss Perfect Run card keeps its current art. The yellow excitement / surprise lines were removed from You Made It, Caught and Dragon Slayed.
- Swipe fix: the edge of the other box no longer shows as a thin line while it is open.
- Boss win/loss card spacing: the artwork (girl and dragon) now starts below the top buttons instead of behind them, "What each word means" has clear space under the title banner (also under the potions line and Compare order), and the bottom of the frame was shortened so the claws sit closer to RUN / RETRY. The card still scales to fit the screen with no scrolling; with the extra room it now scales down a little less.
- Potions popup rebuilt to the new layout: red-and-gold Potions ribbon with the flask baked in, Little Red resting her hands on the frame, live "2 / 4" count with four slots (existing potion sprite when filled, muted outline when empty; slots are display only), a lavender "Use potions for your pet in the Practice Quiz. Limit: 1 per quiz." callout, and two "How to earn more" rows: checklist icon with live "Win 10 different lists" progress bar and "+1 potion" chip, and the uncrowned dragon with "Boss challenge", "No wrong taps \u00b7 Under 1:30", "Once every 24 hours" and a "+2 potions" chip. Cream panel, gold border, slots, bar and chips are CSS; the four PNGs are embedded at game size (about 120 KB total). The green Got it button is in its own footer, so it stays on screen while the body scrolls, and it clears the bottom safe area. Reward chips drop under the rule text on narrow phones instead of squeezing it. Count and progress refresh each time the popup opens. Potion earning, capacity, boss cooldown and the 1-per-quiz rule are untouched. Tapping the dim area or Got it still closes it.
- Boss pause dialog: "Resume battle" is now the large gold-rimmed purple button with a play icon, and "Run" is now "Leave battle" (it exits the battle to the menu, same handler as before) as a quieter outlined button with the door/exit icon. Both are at least 44 px tall on a 320x568 screen. The empty space under the buttons is smaller, the dragon frame is unchanged, the dim is a little lighter so the paused scene shows through, and everything behind the dialog is inactive (taps and keyboard) until you resume or leave. The boss clock still freezes while paused and resumes from the same time.
- Boss pause dialog: the "Leave battle" button now uses the new supplied artwork (purple pill, gold rim, door icon and label baked in) at its natural proportions, with the same handler as before and an aria-label for screen readers. Fits at 320x568 and 440x956; the timer still freezes and resumes at the same time.
- Potions popup: removed the divider line above the "Got it" button (footer still stays pinned).
- Badges and Trophies panels: one shared heading style. "Badges" and "Trophies" are live text in the game's rounded display font, bold, solid dark brown (#402613), no text shadow, outline or bevel, the same responsive size (24 to 30 px, line height 1.15), left-aligned with the card grid. The earned count and info button are grouped on the right; on a very narrow phone that group moves to its own line before the title shrinks. Tab art, progress bar and cards unchanged.
- Badges and Trophies panels: titles moved 10 px in from the card edge. Badge, trophy and boss trophy detail popups: the "Close" pill is replaced by the same gold X button used in the How to play popup, in the upper right corner with 12 px of space from the edges (same handler, aria-label "Close").
- Potion cap: you can now earn at most 2 potions in any rolling 24 hours, counted across list wins, the Boss and Sort it together (before, each source had its own limit, so more than 2 a day was possible). Progress is kept when the cap blocks a potion: a 10th list win is not counted until there is room, and a Boss win with 1 slot left gives 1 potion and says why. The popup says "Max 2 potions can be earned every 24 hours" with a live "Earned in the last 24 hours: 1 / 2" count and the wait time when it is full; the end-of-game messages, Sort it messages and the help text match. Existing players start with an empty 24-hour count. The Boss cooldown and 1-per-quiz rule are unchanged.
- Boss win/loss review: only one box shows at a time. "What each word means" is shown first and the Say it box is one swipe over, with two dots and a "Swipe for Say it" / "Swipe back to word meanings" hint under it (the dots are tappable too). The word-meanings box is now the same purple and gold as Say it, with gold Part 1/2/3 tabs (tabs switch the part; the old sideways swipe between parts is off so it cannot fight the page swipe). The card is much shorter, and RUN / RETRY now fit on screen on a tall phone. The whole result card (artwork, boxes, RUN, RETRY) now scales as one piece to fit your screen, so there is no scrolling on a phone; the top buttons sit on top of the artwork. The swipe hint is centered under the box, and the word-meanings box has breathing room under the title banner when there is no Compare order or potions line above it. Both boxes share one fixed height, so the dots, hint, RUN and RETRY never move when you switch pages or parts. Swiping works from anywhere on the box (a quick flick left or right is enough), not just the title. Compare order sits about 14 px lower, clear of the title banner, with everything under it moved down, and the potions line on Perfect Run is pushed down so it no longer touches the banner.
- Boss Level Ahead card: no more shift when it opens. It used to draw first with the old wide buttons, then swap to the artwork buttons and re-fit about 0.1 to 0.3 seconds later, so the whole card jumped. It now stays hidden for those first few frames and appears once at its final size and position (Boss mode only; Start now / Not now unchanged).
- Main menu fills a tall phone: the title banner, Red, Start the game, Boss Battle and the three chips grow with the spare screen height (about 18% at 440x734, less on narrower phones, none on 375x667 and smaller), and the gaps open up a little on very tall screens. The Little Red bubble and the lists card keep their size.
- Gameplay screen: all unselected answer choices now use one pill style (gold/cream), so colour no longer hints at the correct answer. Labels stay centered inside the pill.
- Step slots: completed = green with check, the current empty slot = gold outline with "Choose the next step" (follows the real step; also exposed as aria-current), later slots muted dashed.
- Skip list: real button restyled as a quiet dark-brown pill, thin muted-gold outline, two cream triangles (inline SVG), live label, whole pill tappable; same skip handler. The version stamp moved to bottom-center during play so it no longer covers the button.
- Power-up badges (Freeze / 50-50) now have 12 px of clear space above the step slots and 3 px below the panel edge, so they never touch the slot outlines.
- Colored answer pills are back: the six-color set cycles by card position again (position only, so color never hints at the right answer). Cream centers and labels unchanged.
- How to play popup: dark chocolate panel (#352517) with ivory text and bold labels (#F6ECD8), soft gold title and section headings (#E8C779), brass scrollbar thumb (#B08A4E) on a subtle track. Title and close button stay fixed on top; rules scroll in between; "Got it" sits in its own solid chocolate footer with a thin muted-gold divider. Bottom fade removed and extra bottom padding added so the last rule scrolls fully into view. All rule text, sections, icons, frame, close button, green Got it button and open/close behavior are unchanged.
- How to play: the bulb rule now sits under its own "Hints" section header (between the three basic taps and Power-ups). Rule text unchanged.
- New potion art (ruby-gem purple bottle) replaces every potion image: Start-screen potion chip, How to play Potions row, potion popups / bag, boss win potions. The chip art was rebuilt around the new bottle (pill and sparkles unchanged, no stretching).
- Boss tab: earned state shows "Trophy earned" in the header (no progress bar), the dragon trophy sprite, boss title, earned stars, a sage-green "Earned Dec 3, 2026" chip, a plum-and-gold "Play again" button (cream play icon) and a smaller cream "View details". Play again uses the same launch as the main-menu Boss Battle shortcut (sound, fade, boss warning screen) and works after a win; a new attempt never removes the earned trophy. Boss not yet earned shows "Locked", empty stars and "Fight the boss".
- Battles played: each finished boss level (win or loss, once) adds to a per-boss count saved in `rc_bossbat_v1` (included in Settings backup and reset). The game had no battle history, so the Boss tab says "Battles played since update".
- Badge / trophy / boss detail popup: centered cream panel with gold frame, enlarged sprite copied from the tapped item, title, status chip (sage "Earned <date>" or muted "Locked"), thin gold divider, left-aligned "How to earn it" and one gold Close. Badge rule text: "Win this list once with any score." (boss list: "Win this boss level once with any score."). Open and close behavior unchanged.
- Settings: Backup and Restore are now one "Save and restore" card ("Your progress is stored only on this device.") with a thin gold divider. Backup group: description, Backup game (shows file-saving guidance when you start), and a "Copy backup code" link that copies the code and confirms (falls back to a selectable code box if the phone blocks copying). Restore group: description, Restore game, and a "Paste backup code" link; the same checks show a clear message for a bad file or code, and "Restore now" still asks "Restore this backup?" before anything is replaced (Cancel / Yes, restore it). Backup file and code format are unchanged.
- Settings: "Delete all game data" now sits in its own cream panel with a muted rust outline and a trash icon. One confirmation with "Cancel" and "Delete all game data" is required before anything is erased (replaces the old two-step popups); Cancel keeps all data.
- Delete all game data confirmation: cream panel with gold trim over a dimmed Settings screen, warning triangle, rust-red title, left-aligned body (same list of data erased), bold "This can’t be undone." line, then "Make a backup first if you want to keep your progress." Amber Cancel sits above the red Delete all game data button; Cancel has initial focus and Escape cancels (Escape no longer also closes Settings). Only the red button erases, with the same scope as before. Panel scrolls if a screen is too short.
- No timer row added (the game has none). Chase art, hearts, score, round/list data, abilities and the top progress bar are unchanged.
- Answer cards: text now stays inside the cream centre (13px side / 16px top-bottom padding, line height 1.3). Cards grow with wrapped text, labels are centred, and cards in a row share the height of the taller one. The pill art is sliced on all four sides so taller cards are not stretched. If any label would wrap past 3 lines in two columns, that question switches to one column. Gaps are a steady 6px.
- Normal play, six answer pills: the pills are real pills again (the original colored pill art with round caps and a stretched centre, not tall cards), single-line pills are 46px with 8px top/bottom text padding, and on narrow phones (360px wide or less) the caps and side padding are slightly smaller. If six pills still do not fit after the existing fitter, the scene (then the Your Order slot rows) shrinks a little, never the pills. Verified at 440x734, 390x844, 375x667 and 390x664. Boss play unchanged.
- Normal play, long answer labels: each pill now gets extra top/bottom padding by how many lines its label wraps (1 line: 8px, 2 lines: 15px, 3 lines: 19px, line height 1.2 for 3 lines), so the text stays inside the cream centre with clear space from the gold trim. The pills stay real pills. To keep six cards on screen, the scene and the Your Order slot rows shrink first. Verified: six long labels at 440x734 and 390x844 all fit; short-label lists still fit at 440x734, 390x844 and 375x667. Boss play unchanged.
- Boss "Your order": each confirmed green answer is now a full-width row (number left, answer text left-aligned in the middle, checkmark right). Rows grow for long labels and wrap at whole words, text stays 14px, and later answers don't change earlier rows. Future slots stay compact numbered placeholders and the current step stays a full-width gold row. (Superseded for Boss play: the Boss play screen is back to the v0.3.12 layout, see below.)
- Boss win/loss review: the card no longer shrinks to fit. The game page scrolls, so every line is read at full size and Compare order, Run and Retry stay reachable. "Say it" is now a plum panel with three labeled rows (Part 1, 2, 3) that stay visible together. "What each word means" is a cream inset with tappable Part 1/2/3 tabs and a "1 of 3 · Swipe or tap a part" indicator. Tabs, the highlighted Say it row, the part subtitle, definitions and indicator stay in sync, by tap or horizontal swipe on the definitions only. Each word and meaning is its own row: bold mnemonic word, regular meaning.
- Boss win/loss review polish: the definitions panel is sized to the active part, so "3 of 3 · Swipe or tap a part" sits 8px under the last row (it updates on tap, swipe and resize). On a Boss loss, Retry is now the big primary button and Leave the small secondary one (Boss win is unchanged: Run primary, Retry secondary). The gap above the buttons is now a modest 10px.
- Version badge (Boss play, win and loss): the version moves into a small bottom bar outside the scrolling content. The bar height includes env(safe-area-inset-bottom) so it clears the iPhone home indicator, and the play/result area ends above it, so it can't cover a card, definition or button. (Now only on the win and loss cards; during Boss play the small version pill is used.)
- Boss win/loss card: it can now be scrolled by finger on iPhone (an inner panel was blocking scroll and the card clipped its content). Horizontal swipes on the word definitions still work. Boss only.
- Boss play screen: put back the v0.3.12 layout (hearts row above the scene, BOSS LEVEL ribbon left, 3-column gold Your Order pills, answer cards below, v0.3.12 hint button size). Removed the later Boss-only play-screen changes (full-width green rows, six-card fit). Normal play, win/loss cards, tabs and the version bar on the result cards are unchanged; during Boss play the small version pill is back instead of the reserved bar.

- Main menu: Start the game now sits directly under the chapter card; the standalone dragon shortcut is replaced by the supplied Boss Battle button, centered under Start at 2/3 of its width (transparent PNG padding trimmed so the whole visible button is the tap target; same handler as before, opens the boss game directly).
- Chapter card shows live "Round N · X of Y lists played" with a progress bar.
- Purple notification badge sits on the upper-right edge of the button's gold trim (same count and visibility as before). Score, potion and badge counters are a centered row below Boss Battle.
- Boss Battle button has the accessible label "Boss Battle".

- Awards (Collection) screen redesigned: sunny woodland background, compact ribbon, amber Back, one parchment board with three built-in tabs (Badges / Trophies / Boss).
- Header per tab: earned count + slim progress bar (live from the save) + info button/rules popover.
- Badges: 3-column grid, earned = cream tile + teal/gold shield + check; locked = tan tile + muted shield + lock. Trophies: 2 columns, bigger art. Boss: dragon art, status, View details.
- Only the grid scrolls; Back and tabs stay fixed. Scoped to #rccpage (Settings unchanged). Save data, unlock rules and rewards untouched.

**Collection header and "i" placement**
- Header: back button alone on the top row (upper-left); the ribbon sits centred on its own row below it (max 280 px, 78% of the width, so it never gets near a corner button). The header "i" is gone.
- The compact circular "i" (22 px, larger invisible tap area) is back on the board's upper-right corner above the first plaque row; grid top padding is 20 px so it never touches the crowns. Its popover opens under it (266 px, pointer tail aimed at the "i").
- The board art is now drawn by `.rcc-frame::before`, so the frame has no stacking context. That lets the dimmed backdrop sit over the board and tabs while the "i" and its popover stay above it.
- Header plus board are centred as one block: equal space above the back button and below the board (83 px at 390x760, 45 px at 360x640), 14 px side margins.
- Plaque typography, grayscale locked state, trophy modal (mm/dd/yyyy or Not earned yet) and the rules text are unchanged from v0.3.14.
- Version bumped to 0.3.16 (`RWH_VERSION`, `version.json`).

**Collection redesign (supplied art only) + new title ribbon**
- Title screen: `RCART.banner` now holds the new higher-quality "Red's Way Home" ribbon (1200 px wide). The Collection header reuses the same image.
- Collection header: round back button (left), ribbon (centre), new wood-and-gold round "i" button (right, `.rcc-info`). The old "My collection" title (kept for screen readers only), "Points banked" line and bottom hint box are gone. The "i" toggles a cream storybook popover (`.rcc-detail`, #4A2511 outline) with the rules for the active tab; tapping a card shows that card's details in the same popover. Dismiss by tapping anywhere else, tapping "i" again, switching tab, or Esc.
- One wood board (`.rcc-board`) from the supplied vertical board art (cropped, 748 px wide), drawn with `border-image` (slice 55, border 27 px) so the gold corners and edges are never stretched. No outer crown frame and no nested second board.
- Gold tabs (`.rcc-t15`, own class so the old pill skin does not touch them): supplied Badges / Trophies / Boss art, overlapping the board's top edge. Active = bright and raised with a soft glow; inactive = desaturated and dimmed. Tabs are compact (92 px max width). Small daisy (cut from the ribbon art) pinned to the Boss tab, no vine.
- Grid: 4 plaques per row (teal crown plaque is each card's background, 420:626 ratio, never stretched), centred icon + title. Steps count and BOSS tag removed from the cards (JS no longer creates them). Titles scale with the plaque (`cqw`, 7.4 to 10 px). Locked = grayed and dimmed, small lock beside the icon. Grid keeps 14 px top / 24 px bottom scroll padding, 4 px side inset, 8 px / 6 px gaps, soft edge fade. Board hugs its content and keeps one minimum height on every tab.
- Polish pass: plaque art is now `.rcc-card::before` so emblem, lock and title can be styled apart. Titles are vertically centred between the emblem and the bottom trim (7.6 to 9.6 px, line-height 1.1, balanced wrap, 15% bottom padding). Earned = vibrant with a soft gold glow and bright title. Locked = plaque, emblem and title desaturated, with a gold, dark-outlined lock that stays in colour. Tabs all end on one line against the board's top edge (active scales up from its bottom edge, no overlap offset). Popover: single outlined tail, 250 px wide, "Tap to close" hint, tappable. Grid padding 12 px top / 20 px bottom, gaps 9 px / 6 px.
- Board swap: the Collection now uses one supplied board image with the Badges / Trophies / Boss tabs built into the art (`--rcc-b3`, 1061x1362, never stretched; `.rcc-frame` keeps that ratio). Tabs are invisible tap areas over the art; inactive tabs are shaded, the active one is brightened. The grid sits inside the gold trim (`.rcc-board` inset). The old 9-slice board, separate tab art and Boss daisy were removed. Checked at 390x760 and 360x640: 4 columns, all 12 badges and 11 trophies fit with no clipping.
- Collection v4: the "i" button moved from the header onto the board's upper-right corner (24 px, wood-and-gold art, larger invisible tap area); the popover opens under it. Header is now back button + centred ribbon. Boss tab uses the same 4-column teal plaque grid as Badges and Trophies (Boss cards use the dragon emblem; the old single red plaque is no longer used by the Collection). Boss tab daisy is back (no vine). Padlocks removed from every locked plaque (JS no longer creates them); locked = full grayscale with muted contrast, earned = full colour. Emblems are lowered and centred in the plaque panel; titles are warm cream (#ffe6b0) with a dark-brown outline, 7.8 to 9.8 px, centred between the emblem and the bottom trim. Grid has 16 px top padding so the first row clears the "i".
- Collection polish v5: plaque stack re-centred (emblem 34 px max, scales with the plaque, top padding 40% / bottom 19% of plaque width so emblem and title clear the crown and the inner border; 2 to 3 line titles centred below). Title type 7.6 to 9.4 px, line-height 1.12, 9% side padding, dark-brown outline kept. Grid side inset 6 px and top padding 20 px. "i" button 22 px at the board's upper right with about 8 px of clear space above the first crowns; popover moved to match. No steps, BOSS tags or padlocks anywhere; locked = grayscale, earned = full colour. Boss tab uses the same 4-column plaque size.
- Collection v6: header is two rows. Row 1 = back button (left) and a compact 38 px "i" (right, back in the header); row 2 = the ribbon centred on its own line (max 300 px). Header plus board are centred as one block with 14 px side margins (equal top and bottom space at 390x760 and 360x640). The "i" popover now explains Badge vs Trophy vs Boss trophy (active tab's rule highlighted). Tapping any card (badge, trophy or boss) opens a details popup: name, Earned mm/dd/yyyy or Not earned yet, and how to earn it; closes with Close, tapping outside, or Esc. Earn dates are now saved as the local calendar day (they were the UTC day, which is tomorrow's date after about 7 pm Eastern); dates already saved are unchanged.
- Collection v7 polish: titles use a rounded storybook stack (`ui-rounded`, SF Pro Rounded, Arial Rounded MT Bold, Nunito, Trebuchet) in cream #FFF3D0 with a #4A2511 outline, 7 to 8.9 px, line-height 1.07, 7.5% side padding, long words break instead of clipping. Header: back button on its own top bar row, ribbon on its own band below (2 px gap), "i" right-aligned with the board edge; header plus board centred with equal 12 px top and bottom padding. "i" popover is compact (266 px) with a "How it works" heading, divided rows, the active tab's row highlighted, one footer line, a pointer tail and a dimmed backdrop (the "i" stays above the dim). Card modal: #4A2511 outline, gold inner trim, rounded storybook type, gold pill Close button; label reads "How it's earned" or "To unlock". Version bumped to 0.3.15 (`RWH_VERSION`, `version.json`).
- Win/lose cards, boss transition and everything outside Collection and the title ribbon are untouched.
- Checked at 390x760 and 360x640 (Badges, Trophies, Boss; earned and locked mix).
- All new CSS is one cascade layer, `<style id="rc14">` (`@layer rc14`). Layered `!important` rules beat the older unlayered `!important` rules, so no more `:not(#z)` chains. JS lives in `<script id="rc14js">`.
- Normal navigation: new four-colour jewel set wired from the supplied sheet (back amber, how-to peridot green, settings sapphire blue, sound coral). Used on the title screen, in play, and on the Settings / Collection pages (`--nr-back` / `--nr-help` now point at the new art). Muted sound = same art, dimmed, with a code-drawn cream slash (no extra art). Boss nav is unchanged (purple).
- Round close (X): amber for Normal, purple for Boss. Added to the Compare order modal (replaces the text Close button; the old one is hidden) and the How to play popup. Art-based `data-art="close"` buttons use the amber X. 52 px touch target. Boss Level Ahead and Paused cards keep their own buttons (an X would sit outside their frames).
- Part 3 transition pill: ONWARD (green compass) replaces the old Fight-the-boss pill art. Same button, same click, aria-label unchanged.
- Boss win / lose pills: RUN (win), LEAVE (lose), RETRY (both) from the supplied sheet. Win card: RUN + RETRY. Lose card: LEAVE + RETRY. Pause popup is unchanged (no RESUME pill was supplied).
- Result cards (all Normal + Boss): HUD (hearts, score, name, progress, streak chip, boss ribbon) fades out behind the card so no text bleeds through. Inner Say it / word-meaning / score boxes are warm parchment (Normal) or soft plum with a gold hairline (Boss), with consistent padding and spacing. Tighter spacing on short screens (under 860 px high) so cards need no extra scrolling.
- Boss stage: BOSS LEVEL ribbon moved to top centre so it no longer sits under the hearts; the streak chip drops below it.
- Boss win / lose animation: the scene froze 1.5 s after the loss, in the middle of the dragon sheet, then waited about 2 s before the card. Now it never freezes until the card is visible, and the card fades in 0.65 s after the one-shot sheet finishes (about 0.9 s sooner on loss). Card now also lifts 14 px as it fades (`translate`, so the fit-scale transform is untouched). Big animation sheets and new art are decoded ahead of time so the first frame never flashes blank.
- Compare modal and How to play: dimmer backdrop, soft pop-in.
- Dev mode (`?dev`) rebuilt: the old button grid is gone. One small pill at the bottom centre. Tap = start the full cycle (35 runs), tap again = pause / resume, long-press = stop and reset. Each of the 12 lists plays Perfect, Win (1-2 mistakes) and Loss (only lists with 4+ steps; the three 3-step lists skip Loss). The 12-step list also plays Parts 1, 2 and 3 and ends with Boss (Perfect). Tap speed and card time can be set in `window.__dev`.
- Version stamp: `RWH_VERSION` and `version.json` are 0.3.14. The earlier Unreleased notes (stamp pill) are included below.

**Version stamp visible on the title screen / Home Screen app**
- The bottom-right stamp (`#rcver`) is now a clearer pill: 11px bold, darker backing, soft shadow, highest z-index. It sits at `right: calc(12px + env(safe-area-inset-right))` and `bottom: calc(12px + env(safe-area-inset-bottom))`, so it clears the iPhone swipe bar in the Home Screen app and in Safari.
- It re-attaches itself if anything removes it and when the app resumes (`pageshow`).
- On the title screen the stamp is also drawn inside the title screen itself (`#rcverH`), so nothing can cover it; the page-level stamp hides while the title screen is showing and takes over in game screens.
- The stamp now measures the visible bottom edge (visual viewport and the title screen's own bottom) and sits 12px above it, so Safari's bottom toolbar can't cover it. Re-checked every 400 ms and on resize/rotate.
- Checked: `viewport-fit=cover` is present; the title screen layout is unchanged (no shifts) at 440x956 and 390x664.

## v0.3.13 (needs commit = yes)
**Collection crown frame, sound icon fix, full verification pass (440x790, 440x956, 430x932, 390x844, 390x664, 360x640)**
- Collection: the new teal crown frame now wraps the tabs, the card grid and the hint box (`<style id="rccfr14">`, wrapper `.rcc-frame` built in `open()`). The art is 420x626, background removed (transparent corners), and the box keeps exactly that ratio, so it is never stretched: width = min(viewport - 24px, (100dvh - 150px) x 0.6711). Content sits inside the safe inner area (padding 25.7% top, 9.2% sides, 11% bottom of the frame width). Tabs and the hint box are inset 20px so they clear the corner flourishes. Boss pill art scales with the frame (`--arw` follows `--fw`).
- Collection cards: 106px tall, 10px name text (min 9px on small frames), "N steps" on its own line, nothing touches the card border. At 440 wide all 12 badges (3 rows x 4) and all 11 trophies show with no scrolling. Under 420px wide the grid switches to 3 columns and scrolls. The Boss tab keeps the red crown card, centred, with the purple Boss pill and dragon trophy.
- YOUR ORDER / confetti sweep: checked every state (normal perfect, win, lose; boss win, lose; quiz open and closed; cutscene; result cards). The green in-play YOUR ORDER list only shows while playing. After the "What was this list for?" quiz no YOUR ORDER and no confetti appear (frame-by-frame check, 0 hits). The unused `confetti()` effect is now switched off in code so it cannot come back.
- Boss entry layout shift (found after you pointed it out): right after Start now the boss screen reflowed once (stage jumped up about 50px, 6px more on small phones) because the "fit" step ran late. It happened only about 80 ms before the black cover lifted, so on a slower phone you could see it. The cover now runs that fit step first and only then fades out (`rcCover` calls `window.rcFitNow()`, exposed from `<script id="rcfit">`). Measured with a 6x slowed CPU: the jump now lands 170 to 430 ms before the fade starts, instead of 0 to 80 ms. Same fix helps Start the game and Skip.
- Boss entry: frame capture at 25 fps. Hub fades to black, the Boss Level Ahead card fades in and holds still (0 layout jump after it settles), Start now fades out to black and the boss round fades in. No clipping at 440x790.
- Pill-image text fit: checked answer cards (3 to 6 cards on 10 lists), quiz options, win / lose / boss result cards, Boss Level Ahead card, collection cards and hint box at 440x790, 440x956, 390x664. Text keeps its side padding and is vertically centred. Only change: the quiz line "Now pick the topic these steps belong to." now balances its wrap (`text-wrap: balance`) so it no longer leaves "to." alone.
- Sound icon fix: the Sound button's `aria-label` never changed after the first tap, so the Boss top bar kept the wrong art (and the label was wrong for screen readers). `rcSndSet()` now updates `aria-label` every time. Checked: muted on load shows the mute art and plays no sounds; unmuted shows the speaker; each tap swaps art, label and sound, and the saved setting matches.
- Skip the boss: after the Part 3 card appears (tested 0.1 s and 1.8 s later) tapping the ruby Skip the boss pill fades out and starts the next list in about 0.3 to 0.4 s.
- Regression pass (unchanged vs 0.3.12): stage ratio, hearts / score position, top icons 10-12px from the top and round, 5-6 card tray fully visible, power-up badges clear of YOUR ORDER, Star chip never opens the collection, potion popup fits, bottom-right version stamp, Boss purple / gold theme, stacked Run / Try again buttons, Part 3 Fight the boss / Try again / Skip the boss.
- Noted, not changed: on tall phones (440x956) the hearts and score sit above the forest stage instead of inside it. This is the same as 0.3.12.
- Files: index.html, CHANGELOG.md, version.json (0.3.13). Needs commit: yes.

## v0.3.12 (2026-12-03)
**Boss Mode win/lose card, navigation art and Part 3 buttons (latest build)**
- Boss DRAGON WINS / PERFECT RUN cards: buttons are now a centred vertical stack. Run (or the primary continue button) is larger on top, Try again is smaller underneath, with clear space above the bottom claw and gem. Nothing overflows sideways (`<style id="rcboss13">`; it also overrides the old fixed 160px width/min/max on `button[data-rcb]` inside boss result cards).
- Spacing: Compare order pill, Say it box and WHAT EACH WORD MEANS box keep equal left/right insets and balanced gaps. The card keeps about 14px more bottom margin (`rfit` avail) so the whole card, buttons and claw fit on screen.
- The title / progress line behind the dragon (`.uxname`, `.uxmeta`) fades out while a boss result card is open, so the smoke and header art no longer collide with it.
- Boss top bar uses the new purple back, pause, gear, sound and mute art (`rcnav13`). Old boss navigation backgrounds are replaced.
- Normal play: Next (list/part) on top and larger, Play again / Try again below (`rcord13`). Win-card button icons changed from the old green arrow to the new play icon (`ib` in the win card, classes `rcnext` / `rcagain`). The `artKey` bypass for `next part | skip boss | skip the boss | skip the boss, next list` stays. The in-play coral Next part / Skip bar (`.uxbarbtns`) is intentionally unchanged.
- Part 3 Skip the boss now uses the ruby Skip pill art (`--rcskip`, 34px / 28px compact).
- Crown teal frame: not applied anywhere yet, because I wasn't sure which card it was for.

**Earlier in this unreleased set**
**Part 3 and boss (added after the first v0.3.12 build)**
- Normal-play Part 3 win card: row 1 = Fight the boss (your new pill art, centred), row 2 = Try again (orange, left) + Skip the boss (green, right). Clear gaps above and below each row; nothing touches the frame or gem at 440x790, 390x664 and 360x640. Label changed from Play again / Skip boss. Selectors: `.ordbtns.rcb3`, `button.rcfightb` (art as background, aspect kept), `button.rcskipb`, `skp()` in rcn2js, `artKey()` bypass, style `rcboss12`.
- Collection: Boss tab now uses the purple Boss pill art (`button[data-ar="boss"]`, still only switches tabs, never launches). Dragon trophy replaced with the high-contrast art (RC_DRG d6). The yellow glow is gone from the static and selected card and only shows on hover / keyboard focus.
- "What was this list for?" now appears only after Part 3 of a 3-part list (Parts 1 and 2 go straight to Next part). Lists with no parts still ask at the end.
- Stale cache: if the server version.json is newer and you are on the main screen, the game reloads itself once (and still shows the tap-to-refresh bar anywhere else).
- Boss Level Ahead card scaled to 97%. Boss win/lose cards (DRAGON WINS / PERFECT RUN) now switch to compact spacing sooner, so the card grows from about 280px to about 340px wide at 440x790 with no clipping (art is scaled as one piece, not stretched).

**Win / summary card**
- New badge / trophy popup ("You earned"): now a small centred card on the body layer (not inside the scaled win card), with only a light dim behind it. It never covers the bottom-right version stamp, does not trap you (tap outside, tap the card, Escape, or it closes by itself after 6 s). Multi-line badge and trophy labels have 14-16px padding and wrap fully.
- Say it box: no longer covered or clipped; multi-line phrases show every line.
- Number bubble (2): about 14px more space under the Score row (8px on compact cards where the bubble is smaller).
- Compact cards (short phones such as 360x640): the 5-6 word list is no longer clipped. Compare order is 36px tall (same proportions), the badge button is 46px, and paddings/margins around Say it and WHAT EACH WORD MEANS are tighter. Gap above the buttons is 12px compact and 18px normal.
- After the "What was this list for?" quiz: YOUR ORDER no longer comes back, the confetti is gone, and the card shows about 1.4 s sooner (quiz pause 450 to 200 ms, Yes hold 1000 to 520 ms, lock 760 to 380 ms, card delay 1250 to 900 ms). "She made it!" unchanged.

**Buttons (normal play)**
- Play again / Try again = orange, Next list / Next part / Skip boss = green on every list and card. The coral/salmon pill is gone from win cards. Boss Mode keeps its purple theme (Fight the boss, Try again, Run).
- On roomy phones the two buttons stack and are larger (about 44px tall). On compact cards they stay side by side.
- Selectors touched: `.ordwin .ordbtns` (column, gap, margin); `.ordbtns button[data-ar]` (width follows height, so art is not stretched); `button.rcfightb`; `button.artlong:not(.rcfightb):not(.uxmenu):not([data-ar])` (new green pill, 176x44 / 112x30 compact); `.ordwin.rcres.rcmc .ordbtns`; `artKey()` in rcskinjs (win-card "Next part", "Skip boss", "Skip the boss, next list" no longer map to the coral art); `skp()` inline props (no forced wrap/flex); last-part label is now "Skip boss". In-play skip buttons (`.uxbarbtns`) stay coral on purpose (not on the win card).

**Top bar**
- Gear (Settings) and Sound now always sit on a full round backing, same as Back and How to play. The art is not redrawn. If the art ever fails to paint, the fallback is a round green (gear) or coral (sound) button with a gold ring and the icon.

**Collection / Boss / potions**
- Only the Badges chip opens the collection. The Star chip no longer navigates and gets no pressed effect.
- Collection: the Boss button / cards no longer launch Boss Mode (removed "Play this boss"). Boss is played only from the main screen.
- Hub boss icon and "Start the boss" now use the same blackout fade as Start game.
- Potion chip popup restored: a centred card with a light dim, fits 360px wide phones, closes with Got it or a tap outside.
- Boss potions: 2 potions (was 3 in the dev build and the old text), only with 0 wrong taps and a finish under 1:30, once every 24 hours. Rules text, How to play row, basket text and the boss result note all say this.

- Kept: version stamp, 0.43 stage with hearts/score inside, top icon offset, 5-6 card tray, quiz feedback, cutscene, win card art, 4-word lose phrase.
- Needs commit: yes (index.html, CHANGELOG.md). version.json unchanged.

## v0.3.11 (2026-12-02)
- Answer cards on phones: the game now fits all 5-6 cards without a half-cut row. It checks whether the cards fit and tightens in steps only if needed: (1) slightly less card padding and gap, (2) shorter empty answer slots under YOUR ORDER, (3) tighter gaps around the stage and bottom bar, a little less card padding, and narrower card side padding so long text wraps to fewer lines. Taller phones (e.g. 412x780, 440x735) keep roomy cards; at 390x664 a 5-card or 6-card list shows every card. On very short screens (about 360x640 or less) it falls back to a short scroll with the soft fade.
- Kept: version stamp, top icon offset, power-up spacing, stage 0.43 with hearts/score inside, quiz feedback, cutscene, win card word list, 4-word lose phrase.
- Needs commit: yes (index.html, CHANGELOG.md, version.json).

## v0.3.10 (2026-12-02)
- Top icons: same 10-12px offset from the top edge on the main screen, while playing, and on win/lose cards, on every phone height (short screens no longer get a smaller offset).
- Power-ups vs YOUR ORDER: space under the power-up badges raised to 16px (was 10px in v0.3.9), so they clear the first slot rows.
- "She made it!" cutscene: the finished YOUR ORDER list now stays visible under the stage while Red hugs Grandma (fades in), instead of a tall empty forest. It fades out as the PERFECT RUN! / YOU MADE IT! card appears. Stage, hug timing and card position unchanged (boss win unchanged).
- Version stamp: small "v0.3.10" label in the bottom-right corner on every screen (no ?dev needed), above the safe area, not clickable. The old dev-only bottom-left label was removed so there is one stamp.
- Checked: win card word list shows all items at 390x664, 6-card lists, quiz feedback, HUD fade and lose phrase untouched.
- Needs commit: yes (index.html, CHANGELOG.md, version.json).

## v0.3.9 (2026-12-02)
- Answer cards (phones): cards with 2-4 lines of text are shorter (about 15px less padding top and bottom, tighter line spacing), so a 3-line card is about 71-86px instead of 82-96px and 5-6 card lists fit more rows. Minimum card height 58px, gaps unchanged. The card area scrolls with a soft fade at the bottom and snaps to whole cards, so no card is left half cut off while scrolling. Works the same on iPhone and Android (plain CSS).
- Top icons (Back, How to play, Settings, Sound): moved down about 10px from the top edge on phones (6px on screens under 640px tall).
- Power-ups vs YOUR ORDER: about 10px more space between the power-up badges and the first rows of the list.
- Not changed: stage shape and size, win card, quiz feedback, cutscene, HUD fade, 4-word lose phrase.
- Needs commit: yes (index.html, CHANGELOG.md, version.json).

## v0.3.8 (2026-12-02)
- Win cards (PERFECT RUN! / YOU MADE IT!): "What each word means" no longer sits in a small box that scrolls inside itself. The card now scales a little smaller on phones (down to about 0.64) so every word shows at once. On tight screens (about 390x664) the list uses slightly smaller text and tighter lines, and the gaps around Compare order and Play again are trimmed. Stars, trophy, banner art and the Play again / Next list buttons are unchanged. A very long list (12 words) can still scroll inside its box as a last resort.
- Answer cards on iPhone (same change as the v0.3.7 entry above, checked again with 3, 5 and 12 step lists): tray keeps at least two full rows of cards.
- Stage height, character spacing, top-bar icons, quiz feedback, cutscene, HUD fade and the 4-word lose phrase are untouched.
- Needs commit: yes (index.html, CHANGELOG.md, version.json).

## v0.3.7 (2026-12-02)
- iPhone step cards: on phone-height screens the hearts and score now sit on top of the scene (they had their own row), the gap under the top bar is trimmed, and the answer tray is guaranteed room for two full rows of cards (60px tall, 5px gaps). At 390x664 (iPhone Safari with bars) you now see 4 full cards plus the hint and Skip/Next bar.
- On very short screens (under about 720px tall) the game screen scrolls up and down a little instead of squeezing the cards. The tray itself still scrolls for long lists.
- Kept: stage shape (width x 0.43), top-bar icons, quiz feedback, win cutscene and cards, HUD fade, lose phrase rule, all other screens.
- Needs commit: yes (index.html, CHANGELOG.md, version.json).

## v0.3.6 (2026-12-02)
- Quiz "What was this list for?": the "Not that one..." and "Yes!..." messages now sit inside the cream panel, above the bottom gold frame and gem, on phone sizes (more room reserved below the four buttons).
- Win cutscene: Red and Grandma now go into the hug within about a tenth of a second after the quiz closes (any leftover run is sped up). The hug pose fades and eases in instead of snapping, and the win card appears a quarter second later so the hug holds. Wolf pose unchanged (it needs new art to soften).
- Win card (PERFECT RUN! and YOU MADE IT!): the top HUD text (list name, round, hearts, score) fades behind the card so the top art no longer collides with it. Card position, stars, badges and buttons are untouched.
- Top bar on the game screen: Settings (gear) added next to How to play and Sound, so the bar matches the main screen (back, how to play, settings, sound). All four fit down to 320 px wide with no overlap with the list title. If a button's art ever fails to paint (for example in a file preview), a plain round fallback button shows instead so it can't vanish.
- Stage and characters: the scene is now a fixed shape (width x 0.43) on every screen instead of changing height with the browser window, so Red, Grandma and the wolf keep the same relative size and spacing on PC and iPhone. The wolf's lying/tripping offsets (22px, 60px, 8px) now scale with the sprite, so win and lose spacing between Red and the wolf matches at 360, 390 and 430 wide.
- Play again / Next list / Skip boss: the result card now fades out (about 0.18s) before the next round starts, so it no longer sits on top of GO! and the new list.
- Stale-build check: the game compares its version with version.json on the server and shows "New version ready, tap to refresh" if the page is old (web only, not local files). version.json is in the repo folder and currently says 0.3.5.
- Not changed: boss win/lose, normal lose, lose cards, button art, star spacing, quiz feedback.
- Needs commit: yes (index.html, CHANGELOG.md, version.json).

## v0.3.5 (2026-12-02)
- Boss lose: fixed the real cause of the "jump". An older rule hid Red and the dragon while the lose animation started, so the run was happening invisibly and she only appeared at the dragon. Red now visibly runs across with her run frames, with the dragon standing in place, then the fall plays as before. The v0.3.4 slower run is kept.
- Only the boss lose run-in changed. No other cards, banners or buttons touched.
- Needs commit: yes.

## v0.3.4 (2026-12-02)
- Boss lose: Red's run toward the dragon is slower (about 1.1s instead of 0.6s) so the running frames are visible before she falls. Uses the existing run frames, no new art.
- If it still looks like a jump on your phone, the live site may be on an older version. Turn on dev mode (add ?dev to the link) and check the version label in the corner.
- Needs commit: yes.

## v0.3.3 (2026-12-02)
- Perfect run card: stars now have a clear gap below the "PERFECT RUN!" banner (they were touching it). Normal win ("YOU MADE IT!") already had space.
- Checked, no change needed: trophies do not touch Compare order; the "What was this list for?" screen stays hidden until its layout settles, so it does not visibly shift; the boss lose card is invisible while it sizes itself and then fades in, so no flicker; the round back button stays visible at the top of every result screen.
- Checked at part 3 (Play again, Fight the boss, Skip boss): all on clean rows, no thin vertical graphic.
- Known: on part 1 and 2 cards, "Next part" is a bigger button than "Play again". It uses different art, so matching it needs new button art.
- Needs commit: yes.

## v0.3.2 (2026-12-02)
- Dev mode now runs at real speed by default, so you see the animations as players do. Taps are paced about like a person (about 1 second each).
- Speed buttons: Real speed (default), Slow-mo (the old "Normal speed", which actually slowed animations to 60%) and Fast speed.
- Needs commit: yes.

## v0.3.1 (2026-12-02)
- Dev mode buttons now match what you asked for: Normal: Perfect win, Normal: Win (1-2 mistakes), Normal: Loss, Boss: Win, Boss: Win (1-2 mistakes), Boss: Loss. Each plays itself to the result card.
- Needs commit: yes.

## v0.3.0 (2026-12-02)
- Adds a version label (bottom left in dev mode).
- Dev mode on the live game. Open the link with `?dev` on the end (example: `https://heyorionx.github.io/Red-Way-Home/?dev`) to show the "Tests" tab. It has buttons that play a full run by themselves: Normal perfect, Normal win, Normal lose, Boss perfect, Boss lose, plus Reset and speed.
- The normal link has no test tab.
- Needs commit: yes.

## v0.2.0 (2026-12-02)
- Win and lose cards (normal and boss) are now full size and wider. They were shrunk to about 80%; they now fill the phone width.
- Cards start higher on the screen, so there is more room for the "Say it" and "What each word means" text.
- Larger text on the cards. The word list scrolls inside the card if it is long.
- Try again / Run / Play again / Next list buttons are bigger (about 135 x 33, up from about 93 x 23).
- Needs commit: yes, after you check the cards on your phone.

## v0.1.1 (2026-12-02): boss win
- Boss win: new 8-frame win animation (Red strikes, dragon reels and falls, dizzy stars, Red cheers). No crown on the dragon. Red walks up and the animation plays on the real dragon position.
- Needs commit: yes, after you test Boss win on your phone.

## v0.1.0 (2026-12-02): boss lose
- Boss lose: Red now glides smoothly toward the dragon after "Oops!" instead of skipping or snapping. Then the new 8-frame lose animation plays.
- Both characters stay visible during the glide.
- Needs commit: yes, after you test Boss lose on your phone.

## v0.0.1 (2026-12-02): normal lose
- Normal lose: new 10-frame lose animation, no screen zoom.
- Removed the jump between running, drawing and falling poses.
- Game now saves as one standalone HTML file (no artifact).

## Still open
- "Next part" and "Skip boss" buttons use different art from Play again / Next list (needs new matching button art)
