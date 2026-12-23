/* ------------------------------------------------------------------ */
/*  The card's styles (theme-aware), in one place.                     */
/* ------------------------------------------------------------------ */
import { css } from "lit";

export const cardStyles = css`
  :host {
    font-family: var(--ha-font-family-body, var(--mdc-typography-font-family, inherit));
    /* grid tokens — theme-aware, calm by default */
    --fb-hourline: var(--divider-color, #8884);
    --fb-halfhour: color-mix(in srgb, var(--divider-color, #8884) 45%, transparent);
    --fb-row-shade: color-mix(in srgb, var(--secondary-text-color, #888) 5%, transparent);
    /* secondary text on tinted event backgrounds: the theme's secondary grey
         drops below a readable contrast there (2.8:1 in dark mode), so derive
         it from the primary text colour instead */
    --fb-soft-text: color-mix(in srgb, var(--primary-text-color, #212121) 85%, transparent);
    /* small grey text (agenda times and places, weather chips): a step
         towards the primary text, so it stays readable on tinted rows and
         grey chips too (4.5:1) */
    --fb-small-text: color-mix(
      in srgb,
      var(--secondary-text-color, #727272) 80%,
      var(--primary-text-color, #212121)
    );
    /* customization tokens — override via theme or card-mod */
    --fb-accent: var(--primary-color);
    --fb-now-color: var(--error-color, #ff5252);
    --fb-radius: 7px;
    --fb-radius-sm: 5px;
    --fb-avatar-size: 34px;
    --fb-past-opacity: 0.5;
    --fb-title-size: 16px;
    --fb-name-size: 13px;
    --fb-event-size: 11.5px;
    --fb-time-size: 9.5px;
    --fb-chip-size: 10.5px;
  }
  ha-card {
    overflow: hidden;
    color: var(--primary-text-color);
  }
  /* background_image: the picture, with the card colour laid over it.
       Doubled class: it must win over the backgrounds of the ready-made styles. */
  :host ha-card.hasbg.hasbg {
    background:
      linear-gradient(
        color-mix(in srgb, var(--card-background-color, #fff) var(--fb-bg-dim), transparent),
        color-mix(in srgb, var(--card-background-color, #fff) var(--fb-bg-dim), transparent)
      ),
      var(--fb-bg-image) center / cover no-repeat;
  }
  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--divider-color);
  }
  /* ---- ready-made looks (style:) ------------------------------
       Complete designs: a drawn scene behind the board (CSS/SVG, a few
       bytes, no photos), their own surface and text colours, type,
       event cards and avatar rings. Classic keeps the HA theme. */
  :host([fbstyle]) ha-card {
    display: block; /* it is in Home Assistant; say so for any other host */
    background-color: var(--fb-scene-base, var(--card-background-color));
    background-image: var(--fb-scene, none);
    background-size: var(--fb-scene-size, auto);
  }
  :host([fbstyle]) .event,
  :host([fbstyle]) .tlbar {
    box-shadow: var(--fb-event-shadow, none);
  }
  :host([fbstyle]) .avatar {
    box-shadow: var(--fb-avatar-ring, none);
  }

  /* Planner: a dotted notebook page, serif headings, index cards */
  :host([fbstyle="planner"]) {
    --fb-scene-base: #fbf8f1;
    --fb-scene: radial-gradient(circle, #d6ccb6 1px, transparent 1.4px);
    --fb-scene-size: 18px 18px;
    --card-background-color: #fbf8f1;
    --ha-card-background: #fbf8f1;
    --primary-background-color: #f3eee2;
    --secondary-background-color: #efe8d8;
    --primary-text-color: #2b2620;
    --secondary-text-color: #675d4e;
    --divider-color: #e2d9c6;
    --primary-color: #b4473a;
    --text-primary-color: #fff;
    --fb-accent: #b4473a;
    --fb-now-color: #b4473a;
    --fb-soft-text: #4a4237;
    --fb-radius: 4px;
    --fb-radius-sm: 3px;
    --fb-fill: 0%;
    --fb-fill-chip: 14%;
    --fb-event-shadow: 0 1px 2px rgba(70, 50, 20, 0.12), 0 3px 8px rgba(70, 50, 20, 0.1);
    --fb-avatar-ring: 0 0 0 2px #fff, 0 1px 4px rgba(70, 50, 20, 0.25);
    --fb-title-size: 19px;
  }
  :host([fbstyle="planner"]) :is(.title, .nowclock, .pname, .nname, .dayhead, .weeknav) {
    font-family: Georgia, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif;
  }
  :host([fbstyle="planner"]) .event {
    border-top: 3px solid var(--pc);
  }

  /* Clear: a calm system look - grouped background, white inset panels,
       system type, soft tinted events, a translucent bar; light and dark
       follow Home Assistant's mode */
  :host([fbstyle="clear"]) {
    --fb-scene-base: #f2f2f7;
    --card-background-color: #ffffff;
    --ha-card-background: #ffffff;
    --primary-background-color: #f2f2f7;
    --secondary-background-color: rgba(118, 118, 128, 0.12);
    --primary-text-color: #000000;
    --secondary-text-color: #6c6c70;
    --divider-color: rgba(60, 60, 67, 0.16);
    /* the increased-contrast system blue: small blue text stays readable */
    --primary-color: #1e6ef4;
    --text-primary-color: #ffffff;
    --fb-accent: #1e6ef4;
    --fb-now-color: #ff383c;
    --fb-soft-text: #3a3a3c;
    --fb-hourline: rgba(60, 60, 67, 0.12);
    --fb-halfhour: rgba(60, 60, 67, 0.05);
    --fb-row-shade: transparent;
    --fb-fill: 16%;
    --fb-fill-chip: 18%;
    --fb-radius: 9px;
    --fb-radius-sm: 6px;
    --fb-panel: #ffffff;
    --fb-bar: rgba(249, 249, 249, 0.82);
    --fb-seg: rgba(118, 118, 128, 0.12);
    --fb-seg-on: #ffffff;
    --fb-avatar-ring: 0 0 0 2px #ffffff, 0 1px 3px rgba(0, 0, 0, 0.12);
    --fb-title-size: 22px;
    --fb-name-size: 13px;
    font-family:
      -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue",
      system-ui, sans-serif;
  }
  :host([fbstyle="clear"][fbdark]) {
    --fb-scene-base: #000000;
    --card-background-color: #1c1c1e;
    --ha-card-background: #1c1c1e;
    --primary-background-color: #000000;
    --secondary-background-color: rgba(118, 118, 128, 0.24);
    --primary-text-color: #ffffff;
    --secondary-text-color: #98989f;
    --divider-color: rgba(84, 84, 88, 0.6);
    --primary-color: #0091ff;
    --fb-accent: #0091ff;
    --fb-now-color: #ff4245;
    --fb-soft-text: #e5e5ea;
    --fb-hourline: rgba(84, 84, 88, 0.45);
    --fb-halfhour: rgba(84, 84, 88, 0.2);
    --fb-fill: 30%;
    --fb-fill-chip: 32%;
    --fb-panel: #1c1c1e;
    --fb-bar: rgba(22, 22, 24, 0.8);
    --fb-seg: rgba(118, 118, 128, 0.24);
    --fb-seg-on: #636366;
    --fb-avatar-ring: 0 0 0 2px #1c1c1e;
  }
  :host([fbstyle="clear"]) ha-card {
    border: none;
    border-radius: 22px;
    box-shadow: none;
  }
  :host([fbstyle="clear"]) .top {
    position: sticky;
    top: 0;
    z-index: 8;
    background: var(--fb-bar);
    backdrop-filter: saturate(180%) blur(20px);
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    border-bottom: 0.5px solid var(--divider-color);
    padding: 14px 20px;
  }
  :host([fbstyle="clear"]) .title {
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  /* the view switch as a segmented control */
  :host([fbstyle="clear"]) .switch {
    background: var(--fb-seg);
    border-radius: 9px;
    padding: 2px;
    gap: 0;
  }
  :host([fbstyle="clear"]) .switch button {
    border-radius: 7px;
    font-weight: 500;
    color: var(--primary-text-color);
    background: transparent;
  }
  :host([fbstyle="clear"]) .switch button.on {
    background: var(--fb-seg-on);
    color: var(--primary-text-color);
    font-weight: 600;
    box-shadow:
      0 3px 8px rgba(0, 0, 0, 0.12),
      0 3px 1px rgba(0, 0, 0, 0.04);
  }
  /* content on inset panels, like grouped lists */
  :host([fbstyle="clear"]) :is(.board, .tlwrap, .weekwrap, .monthwrap, .agenda) {
    background: var(--fb-panel);
    border-radius: 14px;
    margin: 0 12px 12px;
  }
  :host([fbstyle="clear"]) .focus {
    padding: 10px 12px;
  }
  :host([fbstyle="clear"]) .event,
  :host([fbstyle="clear"]) .wchip {
    border-left: 3px solid var(--pc);
    font-weight: 600;
  }
  :host([fbstyle="clear"]) :is(.pname, .nname) {
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  /* Blueprint: an architect's drawing, major and minor grid, technical type */
  :host([fbstyle="blueprint"]) {
    --fb-scene-base: #123a63;
    --fb-scene:
      linear-gradient(rgba(198, 222, 255, 0.16) 1px, transparent 1px),
      linear-gradient(90deg, rgba(198, 222, 255, 0.16) 1px, transparent 1px),
      linear-gradient(rgba(198, 222, 255, 0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(198, 222, 255, 0.06) 1px, transparent 1px);
    --fb-scene-size: 100px 100px, 100px 100px, 20px 20px, 20px 20px;
    --card-background-color: #123a63;
    --ha-card-background: #123a63;
    --primary-background-color: #0f3155;
    --secondary-background-color: rgba(255, 255, 255, 0.08);
    --primary-text-color: #eef5ff;
    --secondary-text-color: #b3cbe6;
    --divider-color: rgba(198, 222, 255, 0.28);
    --primary-color: #f6c445;
    --text-primary-color: #10233a;
    --fb-accent: #f6c445;
    --fb-now-color: #ff8a65;
    --fb-soft-text: #d5e4f6;
    --fb-hourline: rgba(198, 222, 255, 0.24);
    --fb-halfhour: rgba(198, 222, 255, 0.1);
    --fb-row-shade: rgba(255, 255, 255, 0.03);
    --fb-radius: 2px;
    --fb-radius-sm: 2px;
    --fb-fill: 14%;
    --fb-fill-chip: 18%;
    --fb-avatar-ring: 0 0 0 1.5px #eef5ff;
  }
  :host([fbstyle="blueprint"]) :is(.title, .nowclock, .etime, .hour, .tlhours, .nuntil, .weeknav) {
    font-family: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace;
    letter-spacing: 0.02em;
  }
  :host([fbstyle="blueprint"]) .title {
    text-transform: uppercase;
    letter-spacing: 0.12em;
  }
  :host([fbstyle="blueprint"]) :is(.event, .tlbar) {
    outline: 1.5px solid var(--pc, currentColor);
    outline-offset: -1.5px;
  }

  /* Aurora: soft colour clouds behind frosted surfaces */
  :host([fbstyle="aurora"]) {
    --fb-scene-base: #f3f1fb;
    --fb-scene:
      radial-gradient(at 12% 8%, #c4b5fd 0, transparent 46%),
      radial-gradient(at 88% 4%, #99f6e4 0, transparent 42%),
      radial-gradient(at 72% 92%, #fbcfe8 0, transparent 46%),
      radial-gradient(at 8% 88%, #bfdbfe 0, transparent 42%);
    --fb-scene-size: 100% 100%;
    --card-background-color: rgba(255, 255, 255, 0.62);
    --ha-card-background: rgba(255, 255, 255, 0.62);
    --primary-background-color: #f3f1fb;
    --secondary-background-color: rgba(255, 255, 255, 0.5);
    --primary-text-color: #1d1b2f;
    --secondary-text-color: #4a4566;
    --divider-color: rgba(40, 30, 90, 0.12);
    --primary-color: #6d28d9;
    --text-primary-color: #fff;
    --fb-accent: #6d28d9;
    --fb-soft-text: #34304d;
    --fb-radius: 14px;
    --fb-radius-sm: 10px;
    --fb-fill: 34%;
    --fb-fill-chip: 30%;
    --fb-event-shadow: 0 4px 14px rgba(80, 60, 160, 0.14);
    --fb-avatar-ring: 0 0 0 2px rgba(255, 255, 255, 0.9), 0 4px 10px rgba(80, 60, 160, 0.25);
  }

  /* Concrete & wood: calm materials, square edges, a wooden header */
  :host([fbstyle="concrete"]) {
    --fb-scene-base: #d9d6d0;
    --fb-scene: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35 0 0 0 0 .34 0 0 0 0 .32 0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
    --fb-scene-size: 240px 240px;
    --card-background-color: #efede9;
    --ha-card-background: #efede9;
    --primary-background-color: #e6e3de;
    --secondary-background-color: #e3e0da;
    --primary-text-color: #24221f;
    --secondary-text-color: #5a554d;
    --divider-color: rgba(0, 0, 0, 0.12);
    --primary-color: #8a5230;
    --text-primary-color: #fff;
    --fb-accent: #8a5230;
    --fb-now-color: #b5462e;
    --fb-soft-text: #3d3934;
    --fb-radius: 0px;
    --fb-radius-sm: 0px;
    --fb-fill: 0%;
    --fb-fill-chip: 10%;
    --fb-event-shadow: 0 1px 0 rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06);
    --fb-avatar-ring: 0 0 0 2px #efede9;
  }
  :host([fbstyle="concrete"]) ha-card {
    font-family: "Avenir Next", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  }
  :host([fbstyle="concrete"]) .top {
    background-color: #8d5b37;
    background-image:
      url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='120'><filter id='w'><feTurbulence type='fractalNoise' baseFrequency='.004 .18' numOctaves='3' seed='7'/><feColorMatrix values='0 0 0 0 .38 0 0 0 0 .22 0 0 0 0 .1 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23w)'/></svg>"),
      linear-gradient(180deg, #a06a42, #7e4f2e);
    background-size:
      600px 100%,
      auto;
    border-bottom: none;
  }
  :host([fbstyle="concrete"]) .top .title {
    color: #fff7ec;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  }
  :host([fbstyle="concrete"]) .top .switch {
    background: rgba(255, 247, 236, 0.92);
  }

  /* Night: a starry sky, glowing event edges */
  :host([fbstyle="night"]) {
    --fb-scene-base: #0d1230;
    --fb-scene:
      url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'><circle cx='231' cy='286' r='1' fill='%23fff' opacity='0.9'/><circle cx='260' cy='300' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='262' cy='243' r='1.5' fill='%23fff' opacity='0.5'/><circle cx='48' cy='228' r='0.8' fill='%23fff' opacity='0.5'/><circle cx='46' cy='275' r='1.5' fill='%23fff' opacity='0.35'/><circle cx='304' cy='202' r='1' fill='%23fff' opacity='0.5'/><circle cx='319' cy='7' r='1.2' fill='%23fff' opacity='0.35'/><circle cx='30' cy='18' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='307' cy='15' r='1' fill='%23fff' opacity='0.7'/><circle cx='225' cy='302' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='150' cy='255' r='0.6' fill='%23fff' opacity='0.35'/><circle cx='234' cy='142' r='1' fill='%23fff' opacity='0.35'/><circle cx='130' cy='161' r='0.7' fill='%23fff' opacity='0.7'/><circle cx='15' cy='35' r='1.2' fill='%23fff' opacity='0.35'/><circle cx='205' cy='55' r='0.8' fill='%23fff' opacity='0.9'/><circle cx='34' cy='8' r='1.5' fill='%23fff' opacity='0.35'/><circle cx='109' cy='107' r='0.6' fill='%23fff' opacity='0.9'/><circle cx='192' cy='203' r='1' fill='%23fff' opacity='0.35'/><circle cx='289' cy='101' r='1.5' fill='%23fff' opacity='0.7'/><circle cx='172' cy='44' r='0.8' fill='%23fff' opacity='0.7'/><circle cx='7' cy='209' r='0.6' fill='%23fff' opacity='0.5'/><circle cx='126' cy='51' r='0.6' fill='%23fff' opacity='0.35'/><circle cx='238' cy='249' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='229' cy='260' r='0.7' fill='%23fff' opacity='0.5'/><circle cx='214' cy='196' r='0.6' fill='%23fff' opacity='0.9'/><circle cx='215' cy='108' r='0.6' fill='%23fff' opacity='0.7'/><circle cx='303' cy='155' r='0.6' fill='%23fff' opacity='0.5'/><circle cx='95' cy='201' r='1.2' fill='%23fff' opacity='0.35'/><circle cx='21' cy='74' r='0.7' fill='%23fff' opacity='0.9'/><circle cx='132' cy='4' r='1.2' fill='%23fff' opacity='0.7'/><circle cx='151' cy='197' r='0.6' fill='%23fff' opacity='0.35'/><circle cx='46' cy='106' r='1.2' fill='%23fff' opacity='0.5'/><circle cx='7' cy='307' r='0.8' fill='%23fff' opacity='0.7'/><circle cx='318' cy='232' r='0.7' fill='%23fff' opacity='0.9'/></svg>"),
      radial-gradient(ellipse at 80% 0%, rgba(139, 156, 255, 0.25), transparent 55%),
      linear-gradient(160deg, #0b1026 0%, #1b1446 100%);
    --fb-scene-size: 320px 320px, 100% 100%, 100% 100%;
    --card-background-color: rgba(20, 24, 58, 0.78);
    --ha-card-background: rgba(20, 24, 58, 0.78);
    --primary-background-color: #0d1230;
    --secondary-background-color: rgba(255, 255, 255, 0.08);
    --primary-text-color: #eceefa;
    --secondary-text-color: #aeb4d6;
    --divider-color: rgba(255, 255, 255, 0.12);
    --primary-color: #8b9cff;
    --text-primary-color: #0d1230;
    --fb-accent: #8b9cff;
    --fb-now-color: #ff8a8a;
    --fb-soft-text: #d6daf2;
    --fb-hourline: rgba(255, 255, 255, 0.1);
    --fb-halfhour: rgba(255, 255, 255, 0.04);
    --fb-fill: 24%;
    --fb-fill-chip: 26%;
    --fb-radius: 10px;
    --fb-avatar-ring: 0 0 0 2px rgba(139, 156, 255, 0.6), 0 0 12px rgba(139, 156, 255, 0.45);
  }
  :host([fbstyle="night"]) :is(.event, .tlbar) {
    box-shadow:
      0 0 0 1px color-mix(in srgb, var(--pc, #8b9cff) 55%, transparent),
      0 0 14px color-mix(in srgb, var(--pc, #8b9cff) 30%, transparent);
  }

  /* translucent surfaces: headers that stay put need body and blur */
  :host(:is([fbstyle="aurora"], [fbstyle="night"]))
    :is(
      .header-row,
      .allday-row,
      .axis,
      .axis-spacer,
      .corner,
      .tlhead,
      .tlperson,
      .tlcorner,
      .wday,
      .wphead,
      .monthhead,
      .agenda-date
    ) {
    background: color-mix(in srgb, var(--primary-background-color) 88%, transparent);
    -webkit-backdrop-filter: blur(14px);
    backdrop-filter: blur(14px);
  }

  /* High contrast: no tint, a full outline in the person's colour */
  :host([fbstyle="contrast"]) {
    --fb-fill: 0%;
    --fb-fill-chip: 0%;
    --fb-radius: 4px;
    --fb-radius-sm: 4px;
    --fb-event-size: 13px;
    --fb-time-size: 11px;
    --fb-past-opacity: 0.7;
    --fb-hourline: var(--primary-text-color, #212121);
    --fb-soft-text: var(--primary-text-color, #212121);
  }
  :host([fbstyle="contrast"]) .event,
  :host([fbstyle="contrast"]) .tlbar {
    outline: 2px solid var(--pc, currentColor);
    outline-offset: -2px;
    font-weight: 600;
  }
  :host([fbstyle="contrast"]) .nowline {
    border-top-width: 3px;
  }

  /* simple: big type and big targets for grandparents and kids */
  :host([simple]) {
    --fb-title-size: 22px;
    --fb-name-size: 17px;
    --fb-event-size: 16px;
    --fb-time-size: 13px;
    --fb-chip-size: 15px;
    --fb-avatar-size: 48px;
    --fb-event-pad: 8px 10px;
    --fb-head-pad: 10px 6px;
  }
  :host([simple]) .taskbox.check {
    width: 26px;
    height: 26px;
    line-height: 23px;
    font-size: 15px;
  }
  :host([simple]) .titem,
  :host([simple]) .listitem {
    font-size: 17px;
  }
  :host([simple]) .switch button {
    font-size: 17px;
    padding: 10px 18px;
  }

  /* one-switch compact density */
  :host([compact]) {
    --fb-title-size: 14px;
    --fb-name-size: 11.5px;
    --fb-event-size: 10.5px;
    --fb-time-size: 9px;
    --fb-chip-size: 9.5px;
    --fb-avatar-size: 26px;
    --fb-event-pad: 2px 5px;
    --fb-head-pad: 5px 4px;
    --fb-axis-width: 44px;
  }
  :host([compact]) .top,
  :host([compact]) .dayhead,
  :host([compact]) .weekhead {
    padding: 6px 10px;
  }
  :host([compact]) .tabs {
    margin: 4px 10px 0;
  }
  :host([compact]) .focus {
    padding: 5px 10px;
  }
  :host([compact]) .fchip {
    padding: 4px 8px;
  }
  /* "now / next" glance bar */
  .alerts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 0 12px 6px;
  }
  .alert {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 9px;
    border-radius: 999px;
    font-size: var(--fb-chip-size, 10.5px);
    line-height: 1.3;
    border: 1px solid var(--divider-color);
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }
  .alert.a-conflict {
    border-color: color-mix(in srgb, var(--error-color, #db4437) 55%, transparent);
    background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
  }
  .alert.a-late {
    border-color: color-mix(in srgb, var(--error-color, #db4437) 70%, transparent);
    background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
    font-weight: 600;
  }
  .alert.a-ride {
    border-color: color-mix(in srgb, var(--warning-color, #ffa600) 60%, transparent);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
  }
  .eride {
    margin-left: 6px;
    font-weight: 600;
    white-space: nowrap;
  }
  .eride.none {
    color: var(--error-color, #db4437);
  }
  /* ---- companion app ---- */
  /* the day header cell takes the column width; the head inside fills it */
  .pcell {
    position: relative;
    display: flex;
    flex: 1 1 0;
    min-width: var(--fb-col-min, 120px);
  }
  .pcell:has(> .phead.off) {
    flex: 0 0 48px;
    min-width: 48px;
  }
  .pcell > .phead {
    flex: 1;
    min-width: 0;
  }
  .pcell > .pingbtn {
    position: absolute;
    top: 6px;
    right: 6px;
  }
  .pingbtn {
    border: none;
    background: color-mix(in srgb, var(--fb-accent, #03a9f4) 14%, transparent);
    border-radius: 999px;
    padding: 2px 7px;
    margin-left: 4px;
    font-size: 13px;
    cursor: pointer;
    line-height: 1.4;
  }
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
    z-index: 20;
  }
  .pingmenu {
    position: fixed;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 21;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 260px;
    max-width: calc(100vw - 32px);
    padding: 16px;
    border-radius: 16px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  }
  .pinghead {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    margin-bottom: 4px;
  }
  .pingtopic,
  .pingcancel {
    text-align: left;
    border: 1px solid var(--divider-color);
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    border-radius: 12px;
    padding: 12px 14px;
    font: inherit;
    font-size: 15px;
    cursor: pointer;
  }
  button.famchip.meal {
    font-family: inherit;
    cursor: pointer;
  }
  button.famchip.meal:hover,
  button.famchip.meal:focus-visible {
    border-style: solid;
  }
  .impmenu {
    width: min(520px, calc(100vw - 32px));
    max-height: calc(100vh - 48px);
    overflow: auto;
  }
  .imptext {
    font: inherit;
    font-size: 14px;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    resize: vertical;
  }
  .impfile {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  }
  .impfile input {
    font: inherit;
    font-size: 13px;
    max-width: 100%;
  }
  .impfile small {
    color: var(--secondary-text-color);
  }
  .imperr {
    color: var(--error-color, #db4437);
    font-size: 13px;
  }
  .impgo {
    text-align: center;
    font-weight: 600;
  }
  .impgo:disabled {
    opacity: 0.6;
    cursor: default;
  }
  .impfound {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .improw {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 8px;
    align-items: center;
    padding: 6px 8px;
    border-radius: 8px;
    background: var(--secondary-background-color);
  }
  .improw input {
    width: 20px;
    height: 20px;
  }
  .impwhat {
    display: flex;
    flex-direction: column;
    font-size: 14px;
    font-weight: 600;
    min-width: 0;
  }
  .impwhat small {
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .improw select {
    font: inherit;
    font-size: 13px;
    padding: 4px;
    border-radius: 6px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
  }
  .mealmenu {
    max-width: min(440px, calc(100vw - 32px));
  }
  .mealday,
  .meallabel {
    font-size: 13px;
    color: var(--secondary-text-color);
  }
  .meallabel {
    font-weight: 600;
    margin-top: 4px;
  }
  .mealtext {
    font-size: 14px;
    white-space: pre-line;
  }
  .mealing {
    margin: 0;
    padding-left: 20px;
    font-size: 14px;
    max-height: 40vh;
    overflow: auto;
  }
  .mealing li.have {
    color: var(--secondary-text-color);
  }
  .mealshop:disabled {
    opacity: 0.6;
    cursor: default;
  }
  .pingnote {
    font-size: 13px;
    padding: 8px 10px;
    border-radius: 10px;
    background: var(--secondary-background-color);
  }
  .pingtopic small {
    color: var(--secondary-text-color);
  }
  .pingcancel {
    text-align: center;
    background: transparent;
  }
  .toast {
    position: fixed;
    left: 50%;
    bottom: 24px;
    transform: translateX(-50%);
    z-index: 22;
    background: #222;
    color: #fff;
    padding: 10px 16px;
    border-radius: 999px;
    font-size: 14px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  }
  .wallmsg {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 8px 16px;
    padding: 10px 12px;
    border-radius: 14px;
    background: color-mix(
      in srgb,
      var(--fb-accent, #03a9f4) 14%,
      var(--card-background-color, #fff)
    );
    border: 1px solid color-mix(in srgb, var(--fb-accent, #03a9f4) 40%, transparent);
    font-size: 16px;
  }
  .wallmsg .walltext {
    flex: 1;
    min-width: 0;
  }
  .wallmsg small {
    color: var(--fb-soft-text); /* the theme grey falls short on the tint */
    margin-left: 6px;
    font-size: 12px;
  }
  .wallicon {
    font-size: 22px;
  }
  .wallclose {
    border: none;
    background: transparent;
    color: var(--secondary-text-color);
    font-size: 16px;
    cursor: pointer;
    padding: 4px 8px;
  }
  .wallmsg.onsaver {
    position: absolute;
    left: 24px;
    right: 24px;
    top: 20px;
    margin: 0;
    font-size: 22px;
    background: rgba(0, 0, 0, 0.55);
    border-color: rgba(255, 255, 255, 0.25);
    color: #fff;
    z-index: 1;
  }
  .wallmsg.onsaver small {
    color: #ddd;
  }
  .pinboard {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding: 8px 16px 4px;
    align-items: flex-start;
  }
  .pinlist {
    display: contents;
  }
  .pin {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: 6px;
    max-width: 220px;
    padding: 10px 10px 10px 12px;
    background: var(--pin);
    color: #1f2937;
    border-radius: 4px;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
    transform: rotate(var(--tilt));
    font-size: 14px;
    line-height: 1.35;
  }
  .pintext {
    flex: 1;
    overflow-wrap: anywhere;
  }
  .pindone {
    border: none;
    background: rgba(0, 0, 0, 0.08);
    color: #1f2937;
    border-radius: 999px;
    width: 24px;
    height: 24px;
    flex: none;
    cursor: pointer;
  }
  .pinadd {
    border: 1.5px dashed var(--divider-color);
    background: transparent;
    color: var(--secondary-text-color);
    border-radius: 8px;
    padding: 10px 12px;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
  .pinform {
    display: flex;
    gap: 6px;
  }
  .pininput {
    font: inherit;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    min-width: 180px;
  }
  .pinsave {
    border: none;
    border-radius: 8px;
    padding: 8px 12px;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    font: inherit;
    cursor: pointer;
  }
  .tlpresence {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 1px;
    height: 5px;
    pointer-events: none;
  }
  .tlpresence span {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 2px;
    opacity: 0.85;
  }
  .nlate {
    font-size: 14px;
    font-weight: 700;
    color: var(--error-color, #db4437);
  }
  .alert.a-gap {
    border-color: color-mix(in srgb, var(--warning-color, #ffa600) 60%, transparent);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
  }
  .alert small {
    opacity: 0.7;
    margin-left: 3px;
  }
  .focus {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding: 8px 16px;
    border-bottom: 1px solid var(--divider-color);
    scrollbar-width: thin;
  }
  .fchip {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1 1 0;
    min-width: 160px;
    background: var(--secondary-background-color);
    border-radius: 12px;
    padding: 6px 10px;
  }
  .fchip .avatar {
    flex: 0 0 auto;
  }
  .fbody {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.25;
  }
  .fname {
    font-size: 11px;
    color: var(--secondary-text-color);
    font-weight: 600;
  }
  /* block, not flex: on a flex container text-overflow has no effect and a
       chip too narrow for its text would be cut mid-character */
  .fnow,
  .fnext,
  .ffree {
    font-size: 12.5px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .fnow small,
  .fnext small {
    margin-left: 3px;
  }
  .ffree {
    color: var(--secondary-text-color);
    font-weight: 500;
  }
  .fnow small,
  .fnext small {
    color: var(--secondary-text-color);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .fdot {
    display: inline-block;
    vertical-align: middle;
    width: 8px;
    height: 8px;
    margin-right: 4px;
    border-radius: 50%;
    flex: 0 0 8px;
    animation: fb-pulse 2s ease-out infinite;
  }
  .title {
    font-weight: 600;
    font-size: var(--fb-title-size);
  }
  .titlewrap {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .searchbtn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    cursor: pointer;
    flex: none;
  }
  .searchbtn:hover,
  .searchbtn.active {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }
  .searchbar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    border-bottom: 1px solid var(--divider-color);
  }
  .searchbar input {
    flex: 1 1 auto;
    min-width: 0;
    font: inherit;
    font-size: 14px;
    padding: 7px 12px;
    border-radius: 999px;
    border: 1px solid var(--divider-color);
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }
  .searchbar input::-webkit-search-cancel-button {
    display: none; /* the bar has its own close button */
  }
  .searchcount {
    flex: none;
    font-size: 12px;
    color: var(--fb-small-text);
    white-space: nowrap;
  }
  .quickpreview {
    white-space: normal;
    max-width: 45%;
    text-align: right;
  }
  .searchclose {
    flex: none;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
  }

  .switch,
  .tabs {
    display: inline-flex;
    gap: 2px;
    background: var(--secondary-background-color);
    border-radius: 9px;
    padding: 2px;
  }
  /* with many views the toggle may not fit a phone: scroll it, never the card */
  .switch {
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .switch::-webkit-scrollbar {
    display: none;
  }
  /* more tabs to the side: a soft edge says "swipe" */
  .switch.fade-r {
    mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
  }
  .switch.fade-l {
    mask-image: linear-gradient(to left, #000 calc(100% - 28px), transparent);
  }
  .switch.fade-l.fade-r {
    mask-image: linear-gradient(
      to right,
      transparent,
      #000 28px,
      #000 calc(100% - 28px),
      transparent
    );
  }
  .switch button {
    flex: none;
  }
  .switch button,
  .tabs button {
    border: none;
    cursor: pointer;
    background: transparent;
    color: var(--secondary-text-color);
    padding: 5px 12px;
    border-radius: 999px;
    font: inherit;
    font-size: 13px;
    transition:
      background 0.12s ease,
      color 0.12s ease;
  }
  .switch button:hover:not(.on),
  .tabs button:hover:not(.on) {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }
  .switch button.on,
  .tabs button.on {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    font-weight: 600;
    box-shadow: 0 1px 4px color-mix(in srgb, var(--primary-color) 45%, transparent);
  }
  .tabs button.today:not(.on) {
    box-shadow: inset 0 -2px 0 var(--fb-accent);
  }
  .tabs {
    margin: 8px 16px 0;
    flex-wrap: wrap;
  }
  .dayhead,
  .weekhead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 16px;
    border-bottom: 1px solid var(--divider-color);
    flex-wrap: wrap;
  }
  /* Wrapper only exists for the slim header; normally it must not affect
       layout at all, which is what display: contents buys us. */
  .pmeta {
    display: contents;
  }
  :host([slim]) .pmeta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
  }
  :host([slim]) .phead {
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 5px 6px;
  }
  :host([slim]) .pname,
  :host([slim]) .pstatus {
    text-align: left;
  }
  :host([slim]) .dayhead,
  :host([slim]) .weekhead {
    padding: 5px 12px;
  }
  :host([slim]) .tabs {
    margin: 0;
  }
  .dayname {
    font-weight: 700;
    font-size: 15.5px;
    display: inline-flex;
    align-items: center;
  }
  .weeknav {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .nav,
  .nav-now {
    border: none;
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    border-radius: 7px;
    cursor: pointer;
    font: inherit;
    font-size: 13px;
    padding: 5px 10px;
  }
  .nav {
    font-size: 16px;
    line-height: 1;
    padding: 4px 9px;
  }
  .nav-now {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .banner {
    margin: 8px 16px 0;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 12.5px;
    color: var(--text-primary-color, #fff);
    background: var(--error-color, #ff5252);
  }
  .spinner {
    display: inline-block;
    width: 12px;
    height: 12px;
    margin-left: 8px;
    vertical-align: middle;
    border: 2px solid var(--divider-color);
    border-top-color: var(--primary-color);
    border-radius: 50%;
    animation: fb-spin 0.7s linear infinite;
  }
  @keyframes fb-spin {
    to {
      transform: rotate(360deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .spinner {
      animation-duration: 2s;
    }
  }
  .empty {
    position: absolute;
    top: 0;
    left: var(--fb-axis-width, 56px);
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    font-size: 13px;
    pointer-events: none;
  }
  .board {
    max-height: var(--fb-board-max-height, 58vh);
    overflow: auto;
    margin-top: 8px;
  }
  /* keep header, all-day and body columns pixel-aligned: borders must not
       change box width, or the vertical dividers break between the rows. */
  .axis-spacer,
  .phead,
  .axis,
  .col,
  .allday-cell,
  .allday-label {
    box-sizing: border-box;
  }
  .header-row {
    display: flex;
    position: sticky;
    top: 0;
    z-index: 5;
    background: var(--card-background-color, var(--ha-card-background));
    border-bottom: 1px solid var(--divider-color);
  }
  .axis-spacer {
    width: var(--fb-axis-width, 56px);
    flex: 0 0 var(--fb-axis-width, 56px);
    position: sticky;
    left: 0;
    background: inherit;
  }
  .phead {
    flex: 1 1 0;
    min-width: var(--fb-col-min, 120px);
    padding: var(--fb-head-pad, 10px 6px);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    border-left: 1px solid var(--divider-color);
    position: relative;
  }
  .taskchip {
    display: flex;
    align-items: center;
    gap: 5px;
    margin-bottom: 3px;
    padding: 2px 6px;
    border-radius: var(--fb-radius-sm, 5px);
    font-size: var(--fb-chip-size, 10.5px);
    line-height: 1.35;
    cursor: pointer;
    border: 1px dashed var(--divider-color);
    color: var(--primary-text-color);
    background: var(--secondary-background-color);
  }
  .taskchip.overdue {
    border-style: solid;
    border-color: color-mix(in srgb, var(--warning-color, #ffa600) 65%, transparent);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent);
  }
  .taskchip .taskbox {
    flex: 0 0 auto;
    width: 12px;
    height: 12px;
    border-radius: 3px;
    border: 1px solid var(--divider-color);
    font-size: 9px;
    line-height: 11px;
    text-align: center;
    opacity: 0.75;
  }
  .taskchip.overdue .taskbox {
    border-color: var(--warning-color, #ffa600);
    color: var(--warning-color, #ffa600);
    font-weight: 700;
    opacity: 1;
  }
  .taskchip .tasktime {
    flex: 0 0 auto;
    margin-left: auto;
    opacity: 0.7;
    font-variant-numeric: tabular-nums;
  }
  .taskchip .tasktext {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* task_check: a real box to tap, big enough for a finger on the wall */
  .taskchip.checkable {
    cursor: default;
    padding: 0 6px 0 0;
  }
  .taskopen {
    all: unset;
    display: flex;
    align-items: center;
    gap: 5px;
    flex: 1 1 auto;
    min-width: 0;
    min-height: 26px;
    cursor: pointer;
  }
  .taskopen:focus-visible,
  .taskbox.check:focus-visible,
  .toastbtn:focus-visible {
    outline: 2px solid var(--fb-accent, var(--primary-color));
    outline-offset: 1px;
  }
  .taskbox.check {
    all: unset;
    box-sizing: border-box;
    flex: 0 0 auto;
    width: 18px;
    height: 18px;
    margin: 4px 2px 4px 5px;
    border-radius: 4px;
    border: 1.5px solid currentColor;
    font-size: 11px;
    font-weight: 700;
    line-height: 15px;
    text-align: center;
    cursor: pointer;
    opacity: 0.8;
    background: var(--card-background-color, #fff);
  }
  .taskbox.check:hover {
    opacity: 1;
    background: color-mix(in srgb, currentColor 12%, transparent);
  }
  .taskchip.overdue .taskbox.check,
  .agenda-row.overdue .taskbox.check {
    border-color: var(--warning-color, #ffa600);
    color: var(--warning-color, #ffa600);
    opacity: 1;
  }
  .agenda-row.checkable .agenda-title {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .agenda-row.checkable .taskbox.check {
    margin: 0;
    width: 22px;
    height: 22px;
    line-height: 19px;
  }
  .agenda-row.checkable .taskopen {
    display: inline;
    min-height: 0;
  }
  .tasksview {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 12px;
    padding: 12px;
  }
  .tasksview.empty {
    display: block;
    color: var(--fb-small-text, var(--secondary-text-color));
    text-align: center;
    padding: 32px 16px;
  }
  .tcol {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
    padding: 10px;
    border-radius: var(--fb-radius, 10px);
    border-top: 4px solid var(--pc);
    background: var(--secondary-background-color);
  }
  .thead {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
  }
  .tname {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tcount {
    margin-left: auto;
    font-size: 12px;
    font-weight: 500;
    color: var(--fb-small-text, var(--secondary-text-color));
    white-space: nowrap;
  }
  .tgroup {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .tglabel {
    font-size: 12px;
    font-weight: 600;
    color: var(--fb-small-text, var(--secondary-text-color));
    margin-top: 4px;
  }
  .tgroup.late .tglabel {
    color: var(--primary-text-color);
  }
  .titem {
    display: flex;
    align-items: center;
    gap: 4px;
    padding-right: 8px;
    border-radius: var(--fb-radius-sm, 6px);
    background: var(--card-background-color, #fff);
    font-size: 14px;
    color: var(--pc);
  }
  .titem.overdue {
    box-shadow: inset 0 0 0 1px var(--warning-color, #ffa600);
  }
  .titem .taskopen {
    color: var(--primary-text-color);
    min-height: 36px;
  }
  .titem .tasktext {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
  .titem .tasktime {
    margin-left: auto;
    font-size: 12px;
    color: var(--fb-small-text, var(--secondary-text-color));
    white-space: nowrap;
  }
  .titem .taskbox.check {
    width: 22px;
    height: 22px;
    line-height: 19px;
    margin: 6px 4px 6px 8px;
  }
  .tdone {
    font-size: 13px;
    color: var(--fb-small-text, var(--secondary-text-color));
    padding: 6px 0;
  }
  .lists {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 10px;
    padding: 10px 12px 12px;
    border-top: 1px solid var(--divider-color);
  }
  .list {
    border: 1px solid var(--divider-color);
    border-radius: var(--fb-radius, 10px);
    padding: 8px 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .listhead {
    display: flex;
    align-items: baseline;
    gap: 6px;
    font-weight: 600;
    font-size: 14px;
  }
  .listcount {
    margin-left: auto;
    font-weight: 500;
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .listitem {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    min-height: 28px;
  }
  .listitem .taskbox.check {
    margin: 0;
    width: 20px;
    height: 20px;
    line-height: 17px;
  }
  .listtext {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .listform input {
    width: 100%;
    box-sizing: border-box;
    font: inherit;
    font-size: 13px;
    padding: 5px 8px;
    border-radius: var(--fb-radius-sm, 5px);
    border: 1px dashed var(--divider-color);
    background: transparent;
    color: var(--primary-text-color);
  }
  .taskadd {
    all: unset;
    box-sizing: border-box;
    display: block;
    width: 100%;
    margin-bottom: 3px;
    padding: 3px 8px;
    border-radius: var(--fb-radius-sm, 5px);
    border: 1px dashed var(--divider-color);
    font-size: var(--fb-chip-size, 10.5px);
    color: var(--secondary-text-color);
    cursor: pointer;
  }
  .taskadd:hover,
  .taskadd:focus-visible {
    color: var(--primary-text-color);
    border-color: var(--secondary-text-color);
  }
  .taskform {
    display: flex;
    gap: 4px;
    margin-bottom: 3px;
  }
  .taskform input {
    flex: 1 1 auto;
    min-width: 0;
    font: inherit;
    font-size: 13px;
    padding: 4px 6px;
    border-radius: var(--fb-radius-sm, 5px);
    border: 1px solid var(--divider-color);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
  }
  .taskform button {
    border: none;
    border-radius: var(--fb-radius-sm, 5px);
    padding: 4px 8px;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
  }
  .overdue-pill {
    flex: 0 0 auto;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 12.5px;
    font-weight: 600;
    white-space: nowrap;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 22%, transparent);
    border: 1px solid color-mix(in srgb, var(--warning-color, #ffa600) 60%, transparent);
  }
  .toastbtn {
    all: unset;
    margin-left: 12px;
    font-weight: 700;
    text-decoration: underline;
    cursor: pointer;
  }
  /* Sticks right below the person header: the board scrolls to the current
       time on load, and an all-day row inside the scroller would be gone
       before anyone saw it. The offset is the measured header height. */
  .allday-row {
    display: flex;
    position: sticky;
    top: var(--fb-head-h, 0px);
    z-index: 4;
    border-bottom: 1px solid var(--divider-color);
    background: var(--card-background-color, var(--ha-card-background));
  }
  .allday-label {
    font-size: 10px;
    color: var(--secondary-text-color);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 8px;
  }
  .allday-cell {
    flex: 1 1 0;
    min-width: var(--fb-col-min, 120px);
    border-left: 1px solid var(--divider-color);
    padding: 4px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .adchip {
    border-radius: var(--fb-radius-sm);
    padding: 2px 6px;
    font-size: var(--fb-chip-size);
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .avatar {
    width: var(--fb-avatar-size);
    height: var(--fb-avatar-size);
    border-radius: 50%;
    background-size: cover;
    background-position: center;
  }
  .avatar.initials {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #11181f;
    font-weight: 700;
    font-size: 13px;
  }
  .pname {
    font-weight: 600;
    font-size: var(--fb-name-size);
  }
  .pstatus {
    font-size: 10.5px;
    color: var(--secondary-text-color);
  }
  .body {
    display: flex;
    position: relative;
  }
  .axis {
    width: var(--fb-axis-width, 56px);
    flex: 0 0 var(--fb-axis-width, 56px);
    position: sticky;
    left: 0;
    background: var(--card-background-color, var(--ha-card-background));
    z-index: 4;
    border-right: 1px solid var(--divider-color);
  }
  .hour {
    position: absolute;
    right: 8px;
    transform: translateY(-50%);
    font-size: 11px;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  /* first hour label would be clipped by the header above */
  .hour:first-child {
    transform: none;
    margin-top: 1px;
  }
  .col {
    flex: 1 1 0;
    min-width: var(--fb-col-min, 120px);
    position: relative;
    border-left: 1px solid var(--divider-color);
  }
  .col.creatable {
    cursor: copy;
  }
  .event {
    position: absolute;
    border-radius: var(--fb-radius);
    padding: var(--fb-event-pad, 4px 7px);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 2px;
    box-sizing: border-box;
    cursor: pointer;
    z-index: 2;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
    transition:
      box-shadow 0.12s ease,
      transform 0.12s ease;
  }
  .event:hover {
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18);
    transform: translateY(-1px);
    z-index: 4;
  }
  /* long "background" events (OGS, Freispiel …): faint full-width band behind
       the normal event blocks so short lessons keep the full column width. */
  .band {
    position: absolute;
    left: 2px;
    right: 2px;
    border-radius: var(--fb-radius);
    padding: 3px 7px;
    overflow: hidden;
    box-sizing: border-box;
    cursor: pointer;
    z-index: 1;
    display: flex;
    justify-content: flex-end; /* keep label clear of left-aligned event blocks */
    align-items: flex-start;
  }
  .band .etitle {
    max-width: 90%;
    font-weight: 600;
    font-size: 10px;
    color: var(--primary-text-color);
    border-radius: 999px;
    padding: 1px 8px;
  }
  .cicon {
    --mdc-icon-size: 13px;
    width: 13px;
    height: 13px;
    vertical-align: -2px;
    margin-right: 3px;
    opacity: 0.85;
  }
  .event.draggable {
    touch-action: none;
    cursor: grab;
  }
  .event.dragging {
    cursor: grabbing;
    z-index: 20;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
    opacity: 0.94;
    transition: none;
  }
  /* resize grabber at the bottom edge */
  .rz {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 9px;
    cursor: ns-resize;
    touch-action: none;
  }
  .rz::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: 2px;
    width: 20px;
    height: 3px;
    transform: translateX(-50%);
    border-radius: 2px;
    background: currentColor;
    opacity: 0;
    transition: opacity 0.12s ease;
  }
  .event.draggable:hover .rz::after {
    opacity: 0.4;
  }
  .event.tentative {
    opacity: 0.72;
    border-style: dashed;
    background-image: repeating-linear-gradient(
      135deg,
      transparent 0 6px,
      rgba(255, 255, 255, 0.06) 6px 12px
    );
  }
  .event.overflow {
    background: var(--secondary-background-color);
    border: 1px dashed var(--divider-color);
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    z-index: 6;
  }
  .event.overflow .etitle {
    font-weight: 700;
  }
  /* very short events (breaks etc.): thin single-line strip drawn on top so
       neighbours' min-height can't cover them */
  .event.slim {
    z-index: 3;
    flex-direction: row;
    align-items: center;
    gap: 4px;
    padding: 0 5px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }
  .event.slim .etitle {
    font-size: calc(var(--fb-event-size) - 1.5px);
    font-weight: 600;
  }
  .event.slim .etime,
  .event.slim .eprog {
    display: none;
  }
  .phead {
    cursor: pointer;
  }
  .phead.off,
  .col.off,
  .allday-cell.off {
    flex: 0 0 48px;
    min-width: 48px;
  }
  .phead.off .avatar,
  .wphead.off .avatar,
  .tlrow.off .avatar {
    opacity: 0.35;
    filter: grayscale(0.8);
  }
  .wphead {
    cursor: pointer;
  }
  .wphead.off span {
    opacity: 0.4;
  }
  .tlperson {
    cursor: pointer;
  }
  .tlrow.off .pname,
  .tlrow.off .pstatus {
    opacity: 0.4;
  }
  .pbadges {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 3px;
    margin-top: 2px;
  }
  .pbadge {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-size: 10px;
    font-weight: 600;
    color: var(--secondary-text-color);
    background: var(--secondary-background-color);
    border-radius: 999px;
    padding: 1px 7px;
    cursor: pointer;
    white-space: nowrap;
  }
  .pbadge ha-icon {
    --mdc-icon-size: 12px;
    width: 12px;
    height: 12px;
    display: inline-flex;
    align-items: center;
  }
  @media (pointer: coarse) {
    .switch button,
    .tabs button {
      padding: 8px 14px;
    }
    /* fingers: small boxes keep their look but take a bigger touch area */
    .taskbox.check,
    .pindone,
    .weeknav .nav,
    .pfchip,
    .pinfold {
      position: relative;
    }
    .taskbox.check::after,
    .pindone::after,
    .weeknav .nav::after {
      content: "";
      position: absolute;
      inset: -10px;
    }
    .weeknav .nav {
      min-width: 36px;
      min-height: 36px;
    }
    .pindone {
      width: 30px;
      height: 30px;
    }
    .listitem {
      min-height: 40px;
    }
  }
  /* new event: who else it goes to */
  .dlg-also {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin: -2px 0 10px;
  }
  .dlg-also-l {
    font-size: 12.5px;
    color: var(--secondary-text-color);
    margin-right: 2px;
  }
  /* person filter: who this device shows */
  .pfilter {
    display: flex;
    gap: 6px;
    padding: 6px 16px 2px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .pfilter::-webkit-scrollbar {
    display: none;
  }
  .pfall,
  .pfchip {
    position: relative;
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 36px;
    padding: 3px 12px 3px 4px;
    border-radius: 999px;
    border: 1.5px solid var(--divider-color);
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
  .pfall {
    padding: 3px 14px;
  }
  .pfchip .avatar {
    width: 28px;
    height: 28px;
    font-size: 11px;
  }
  .pfall.on,
  .pfchip.on {
    border-color: var(--fb-accent, var(--primary-color));
    background: color-mix(in srgb, var(--fb-accent, var(--primary-color)) 14%, transparent);
    font-weight: 600;
  }
  /* phones: avatars alone, so everyone fits in one row */
  @media (max-width: 600px) {
    .pfchip {
      padding: 3px;
    }
    /* the name stays for screen readers, only the eye skips it */
    .pfchip .pfname {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
  .pinboard.folded {
    padding-top: 4px;
    padding-bottom: 4px;
  }
  .pinfold {
    border: 1.5px solid var(--divider-color);
    background: transparent;
    color: var(--primary-text-color);
    border-radius: 999px;
    min-height: 36px;
    padding: 4px 14px;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
  /* phones: tighter columns, smaller chrome, everything still scrollable */
  @media (max-width: 600px) {
    .focus {
      flex-wrap: wrap;
      overflow-x: visible;
    }
    .fchip {
      min-width: 140px;
    }
    :host {
      --fb-col-min: 96px;
      --fb-avatar-size: 28px;
      --fb-axis-width: 42px;
      --fb-title-size: 14px;
      --fb-name-size: 11.5px;
      --fb-event-size: 10.5px;
      --fb-chip-size: 10px;
    }
    .top {
      flex-wrap: wrap;
      gap: 6px;
    }
    .switch button {
      padding: 5px 9px;
    }
    .phead {
      padding: 6px 4px;
      gap: 2px;
    }
    .hour {
      font-size: 9.5px;
      right: 4px;
    }
    .weeknav {
      gap: 4px;
    }
    .band .etitle {
      font-size: 9px;
      padding: 1px 6px;
    }
    .pbadge {
      font-size: 9px;
      padding: 1px 5px;
    }
  }
  .wchip,
  .adchip,
  .mchip {
    transition: box-shadow 0.12s ease;
  }
  .wchip:hover,
  .adchip:hover,
  .mchip:hover {
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  }
  .agenda-row {
    transition: background 0.12s ease;
  }
  .agenda-row.task .agenda-title {
    font-weight: 600;
  }
  .agenda-row.task.overdue .agenda-title {
    color: var(--warning-color, #ffa600);
  }
  .agenda-row:hover {
    background: var(--secondary-background-color);
  }
  .wchip.tentative,
  .mchip.tentative,
  .adchip.tentative {
    opacity: 0.72;
    border-style: dashed;
  }
  .agenda-row.tentative .agenda-bar {
    opacity: 0.55;
  }
  .agenda-row.tentative .agenda-title {
    font-style: italic;
  }
  .etitle {
    font-size: var(--fb-event-size);
    font-weight: 600;
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .etime {
    font-size: var(--fb-time-size);
    color: var(--fb-soft-text);
    font-variant-numeric: tabular-nums;
  }
  .nowline {
    position: absolute;
    left: var(--fb-axis-width, 56px);
    right: 0;
    border-top: 2px solid var(--fb-now-color);
    z-index: 7;
    pointer-events: none;
  }
  .nowline::after {
    content: "";
    position: absolute;
    left: -3px;
    top: -5px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--fb-now-color);
    animation: fb-pulse 2s ease-out infinite;
  }
  @keyframes fb-pulse {
    0%,
    100% {
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--fb-now-color) 40%, transparent);
    }
    50% {
      box-shadow: 0 0 0 7px transparent;
    }
  }
  @keyframes fb-fade {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  .board,
  .weekwrap,
  .agenda,
  .monthgrid {
    animation: fb-fade 0.18s ease;
  }
  .board::-webkit-scrollbar,
  .weekwrap::-webkit-scrollbar,
  .agenda::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  .board::-webkit-scrollbar-thumb,
  .weekwrap::-webkit-scrollbar-thumb,
  .agenda::-webkit-scrollbar-thumb {
    background: var(--divider-color);
    border-radius: 8px;
  }
  @media (prefers-reduced-motion: reduce) {
    .board,
    .weekwrap,
    .agenda,
    .monthgrid,
    .nowline::after,
    .event {
      animation: none !important;
      transition: none !important;
    }
  }
  .nowline span {
    /* start at the axis' left edge, whatever its width; a long 12-hour label
         ("10:20 AM") may reach over the line, so it sits above the dot */
    position: absolute;
    left: calc(2px - var(--fb-axis-width, 56px));
    z-index: 1;
    white-space: nowrap;
    top: -8px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-primary-color, #fff);
    background: var(--fb-now-color);
    padding: 1px 5px;
    border-radius: 5px;
    font-variant-numeric: tabular-nums;
  }
  /* timeline (horizontal) */
  .tlwrap {
    overflow: auto;
    max-height: var(--fb-board-max-height, 58vh);
    margin-top: 8px;
    animation: fb-fade 0.18s ease;
  }
  .tlgrid {
    position: relative;
  }
  .tlhead {
    display: flex;
    position: sticky;
    top: 0;
    z-index: 5;
    background: var(--card-background-color, var(--ha-card-background));
    border-bottom: 1px solid var(--divider-color);
    height: 26px;
  }
  .tlcorner {
    width: var(--fb-tl-label, 150px);
    flex: 0 0 var(--fb-tl-label, 150px);
    position: sticky;
    left: 0;
    background: inherit;
    z-index: 2;
  }
  .tlhours {
    position: relative;
  }
  .tlhour {
    position: absolute;
    top: 5px;
    transform: translateX(-50%);
    font-size: 10.5px;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  /* the outer labels would be half cut off by the scroll box: pull the first
       one inside the grid and hang the last one to the left of its line */
  .tlhour:first-child {
    transform: none;
  }
  .tlhour:last-child {
    transform: translateX(-100%);
  }
  .tlrow {
    display: flex;
    border-bottom: 1px solid var(--divider-color);
  }
  .tlperson {
    width: var(--fb-tl-label, 150px);
    flex: 0 0 var(--fb-tl-label, 150px);
    position: sticky;
    left: 0;
    z-index: 4;
    background: var(--card-background-color, var(--ha-card-background));
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    box-sizing: border-box;
    border-right: 1px solid var(--divider-color);
  }
  .tlperson .pname {
    font-size: 12.5px;
  }
  .tlcanvas {
    position: relative;
    flex: 0 0 auto;
  }
  .tlcanvas.creatable {
    cursor: copy;
  }
  .tlbar {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 7px;
    border-radius: var(--fb-radius);
    overflow: hidden;
    box-sizing: border-box;
    cursor: pointer;
    white-space: nowrap;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
    transition:
      box-shadow 0.12s ease,
      transform 0.12s ease;
  }
  .tlbar.draggable {
    cursor: grab;
    touch-action: pan-y;
  }
  .tlbar.dragging {
    cursor: grabbing;
    z-index: 20;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
    opacity: 0.94;
    transition: none;
  }
  /* resize grabber on the right edge (timeline runs horizontally) */
  .rzx {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    width: 9px;
    cursor: ew-resize;
    touch-action: none;
  }
  .rzx::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 3px;
    transform: translateY(-50%);
    height: 12px;
    width: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0;
    transition: opacity 0.12s ease;
  }
  .tlbar:hover .rzx::after {
    opacity: 0.45;
  }
  .tlbar:hover {
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18);
    transform: translateY(-1px);
    z-index: 3;
  }
  .tlbar.tentative {
    opacity: 0.72;
    border-style: dashed;
  }
  .tlbar .etime {
    flex: 0 0 auto;
  }
  .tlnow {
    position: absolute;
    top: 0;
    bottom: 0;
    border-left: 2px solid var(--fb-now-color);
    z-index: 6;
    pointer-events: none;
  }
  .tlnow span {
    position: absolute;
    top: 2px;
    left: -1px;
    transform: translateX(-50%);
    white-space: nowrap; /* "10:20 AM" broke onto two lines */
    font-size: 10px;
    font-weight: 600;
    color: var(--text-primary-color, #fff);
    background: var(--fb-now-color);
    padding: 1px 5px;
    border-radius: 5px;
    font-variant-numeric: tabular-nums;
  }
  /* agenda */
  .agenda {
    max-height: var(--fb-agenda-max-height, 60vh);
    overflow: auto;
    padding: 4px 0 8px;
  }
  .agenda-empty {
    padding: 28px 16px;
    text-align: center;
    color: var(--secondary-text-color);
    font-size: 13px;
  }
  .agenda-day {
    padding: 0 12px;
  }
  .agenda-date {
    position: sticky;
    top: 0;
    z-index: 2;
    background: var(--card-background-color, var(--ha-card-background));
    font-weight: 600;
    font-size: 13px;
    padding: 8px 4px 4px;
    border-bottom: 1px solid var(--divider-color);
  }
  .agenda-date.today {
    color: color-mix(in srgb, var(--fb-accent) 60%, var(--primary-text-color));
  }
  .agenda-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 4px;
    cursor: pointer;
    border-bottom: 1px solid var(--divider-color);
  }
  .agenda-row:hover {
    background: var(--secondary-background-color);
  }
  .agenda-time {
    flex: 0 0 auto;
    min-width: 92px;
    white-space: nowrap;
    font-size: 12px;
    color: var(--fb-small-text);
    font-variant-numeric: tabular-nums;
  }
  .agenda-bar {
    flex: 0 0 4px;
    align-self: stretch;
    border-radius: 2px;
  }
  .agenda-main {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .agenda-title {
    font-size: 13.5px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .agenda-meta {
    font-size: 11px;
    color: var(--fb-small-text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* month */
  .monthwrap {
    overflow: auto;
    max-height: var(--fb-month-max-height, 62vh);
    padding: 0 8px 8px;
  }
  .monthhead {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    position: sticky;
    top: 0;
    z-index: 2;
    background: var(--card-background-color, var(--ha-card-background));
  }
  .mhcell {
    text-align: center;
    font-size: 11px;
    font-weight: 600;
    color: var(--secondary-text-color);
    padding: 6px 0;
    border-bottom: 1px solid var(--divider-color);
  }
  .monthgrid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    grid-auto-rows: minmax(64px, 1fr);
  }
  .mcell {
    border-right: 1px solid var(--divider-color);
    border-bottom: 1px solid var(--divider-color);
    padding: 3px;
    cursor: pointer;
    overflow: hidden;
    box-sizing: border-box;
  }
  .mcell:nth-child(7n) {
    border-right: none;
  }
  .mcell.out {
    background: color-mix(in srgb, var(--secondary-text-color, #888) 4%, transparent);
  }
  .mcell.out .mdate {
    opacity: 0.45;
  }
  .mcell:hover {
    background: var(--secondary-background-color);
  }
  .mcell.today {
    background: color-mix(in srgb, var(--fb-accent) 7%, transparent);
    box-shadow: inset 0 0 0 1.5px var(--fb-accent);
  }
  .mcell.wkend:not(.today) {
    background: color-mix(in srgb, var(--secondary-text-color, #888) 3.5%, transparent);
  }
  .mdate {
    font-size: 12px;
    font-weight: 600;
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-variant-numeric: tabular-nums;
  }
  .mdate.today {
    background: var(--fb-accent);
    color: var(--text-primary-color, #fff);
    border-radius: 50%;
  }
  .mchips {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 2px;
  }
  .mchip {
    font-size: 10px;
    font-weight: 600;
    padding: 1px 4px;
    border-radius: 3px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mmore {
    font-size: 9.5px;
    color: var(--secondary-text-color);
    padding-left: 4px;
  }
  /* text only for screen readers (the visible text stays part of the name) */
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    white-space: nowrap;
  }
  /* containing block for .sr (the week's .wday already is one: sticky) */
  .mcell {
    position: relative;
  }

  /* shared family calendars: holidays, bin collection … above the people */
  .famband {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 6px;
    padding: 6px 16px;
    border-bottom: 1px solid var(--divider-color);
  }
  .now .famband,
  .agenda .famband {
    padding: 0 0 8px;
    border-bottom: none;
  }
  .agenda .famband {
    padding-top: 6px;
  }
  .famchip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 100%;
    min-width: 0;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.3;
    padding: 2px 8px;
    border-radius: 999px;
    border: 1px dashed var(--fc);
    background: color-mix(in srgb, var(--fc) 10%, var(--card-background-color, #fff));
    color: var(--primary-text-color);
  }
  .famchip ha-icon {
    --mdc-icon-size: 14px;
    color: var(--fc);
    flex: none;
  }
  .famchip b {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .famtext {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
  .wday .famchip,
  .mchips .famchip {
    font-size: 10px;
    padding: 1px 6px;
    align-self: stretch;
  }
  /* the week's day column is narrow: let a title take two lines there */
  .wday .famchip {
    border-radius: 8px;
    flex-wrap: wrap;
    row-gap: 0;
  }
  .wday .famtext {
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow-wrap: break-word;
    hyphens: auto;
  }
  .wday:has(.famchip) {
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 3px;
  }

  /* night screen: dark, dimmed, calm - for the hours nobody looks closely.
       Colours set outright (no opacity), so it stays dark on any theme and
       any page behind the card. */
  ha-card.saver {
    display: block;
    position: relative;
    overflow: hidden;
    height: 100%;
    min-height: 60vh;
    background: #000;
    cursor: pointer;
  }
  .saverbg {
    position: absolute;
    inset: -40px;
    background-size: cover;
    background-position: center;
    filter: blur(28px) brightness(0.55);
  }
  .saverimg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    animation: saverin 1.2s ease;
  }
  @keyframes saverin {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  .saverclock {
    position: absolute;
    left: 24px;
    bottom: 20px;
    display: flex;
    flex-direction: column;
    color: #fff;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
  }
  .savertime {
    font-size: 64px;
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .saverdate {
    font-size: 20px;
    margin-top: 6px;
  }
  @media (prefers-reduced-motion: reduce) {
    .saverimg {
      animation: none;
    }
  }
  :host([night]) ha-card {
    --ha-card-background: #000;
    --card-background-color: #000;
    --primary-text-color: #a3a3a3;
    --secondary-text-color: #747474;
    --divider-color: #1c1c1c;
    --secondary-background-color: #111;
    /* derived from the day's text colour on :host - redo it for the night */
    --fb-soft-text: #8c8c8c;
    display: block;
    background: #000;
    color: var(--primary-text-color);
  }
  :host([night]) .now {
    padding-top: 24px;
  }
  :host([night]) .nowclock {
    font-size: clamp(56px, 14vw, 120px);
    font-weight: 300;
    letter-spacing: -0.02em;
  }
  :host([night]) .nrow {
    background: #0b0b0b;
    border-left-color: color-mix(in srgb, var(--pc) 45%, #000);
  }
  :host([night]) .famchip,
  :host([night]) .cdchip {
    background: #111;
    border-color: #2a2a2a;
  }
  :host([night]) .avatar,
  :host([night]) .nprog,
  :host([night]) .ndot {
    filter: grayscale(0.5) brightness(0.6);
  }

  /* countdowns in the now view: "🏖️ Holiday · in 12 days" */
  .cdband {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 8px;
    margin: -2px 0 12px;
  }
  .cdchip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    min-width: 0;
    font-size: 13px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--fc) 14%, var(--card-background-color, #fff));
    border: 1px solid color-mix(in srgb, var(--fc) 45%, transparent);
  }
  .cdchip ha-icon {
    --mdc-icon-size: 15px;
    color: var(--fc);
    flex: none;
  }
  .cdchip b {
    font-weight: 700;
    white-space: nowrap;
    color: var(--fb-soft-text);
  }

  /* "now" view: large, calm glance for wall tablets and small displays */
  .now {
    padding: 12px 16px 16px;
  }
  .nowhead {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 4px 14px;
    margin-bottom: 12px;
  }
  .nowclock {
    font-size: clamp(32px, 7vw, 56px);
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .nowdate {
    font-size: clamp(14px, 2.4vw, 18px);
    color: var(--secondary-text-color);
  }
  .nowhead .wx {
    align-self: center;
    margin-left: 0;
  }
  .nowlist {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    gap: 10px;
  }
  .nrow {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 12px 14px;
    border-radius: var(--fb-radius);
    background: color-mix(in srgb, var(--pc) 9%, var(--card-background-color, #fff));
    border-left: 4px solid var(--pc);
    min-width: 0;
  }
  .nrow .avatar {
    width: 44px;
    height: 44px;
    flex: none;
    font-size: 15px;
  }
  .nbody {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .nname {
    font-weight: 700;
    font-size: 15px;
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .nstat {
    font-weight: 400;
    font-size: 12px;
    color: var(--fb-soft-text);
  }
  .nallday {
    align-self: flex-start;
    font-size: 12px;
    font-weight: 600;
    padding: 1px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--pc) 22%, transparent);
  }
  .ncur {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 8px;
    font-size: clamp(17px, 2.6vw, 22px);
    font-weight: 700;
    line-height: 1.25;
  }
  .ncur .ntitle {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .ndot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--pc);
    align-self: center;
    flex: none;
  }
  .nuntil {
    font-size: 13px;
    font-weight: 500;
    color: var(--fb-soft-text);
  }
  .nfree {
    color: var(--secondary-text-color);
    font-weight: 500;
  }
  .nprog {
    flex-basis: 100%;
    height: 4px;
    border-radius: 2px;
    background: color-mix(in srgb, var(--pc) 20%, transparent);
    overflow: hidden;
    margin-top: 2px;
  }
  .nprog i {
    display: block;
    height: 100%;
    background: var(--pc);
  }
  .nnext {
    font-size: 14px;
    color: var(--fb-soft-text);
    overflow-wrap: anywhere;
  }
  .nnext b {
    color: var(--primary-text-color);
    font-weight: 600;
    white-space: nowrap;
  }
  /* weather chip */
  .wx {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 12px;
    font-weight: 600;
    color: var(--fb-small-text);
    vertical-align: middle;
    font-variant-numeric: tabular-nums;
    background: var(--secondary-background-color);
    border-radius: 999px;
    padding: 2px 9px 2px 5px;
    margin-left: 6px;
  }
  .wx ha-icon {
    --mdc-icon-size: 18px;
    color: var(--primary-text-color);
  }
  .agenda-date .wx {
    margin-left: 4px;
  }
  .wx.short {
    font-size: 11px;
    padding: 1px 6px 1px 3px;
    margin-left: 4px;
  }
  .wx.short ha-icon {
    --mdc-icon-size: 15px;
  }
  /* the week's day column is narrow: weather goes under the weekday */
  .wday:has(.wx) {
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 3px;
  }
  .wday .wx.short {
    margin-left: 0;
  }
  .wx.icon {
    background: none;
    padding: 0;
    margin: 0;
  }
  .wx.icon ha-icon {
    --mdc-icon-size: 15px;
    color: var(--secondary-text-color);
  }
  .mtop {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  /* faded past events + map link */
  .past {
    opacity: var(--fb-past-opacity);
  }
  /* progress bar inside a running day event */
  .eprog {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: var(--divider-color);
  }
  .eprog > div {
    height: 100%;
    background: var(--fb-now-color);
  }
  /* agenda: countdown + running progress */
  .agenda-cd {
    flex: 0 0 auto;
    font-size: 11px;
    font-weight: 600;
    /* the accent alone is too light for small text (HA's blue: 2.4:1) */
    color: color-mix(in srgb, var(--fb-accent) 60%, var(--primary-text-color));
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .agenda-row.current {
    background: color-mix(in srgb, var(--fb-accent) 6%, transparent);
  }
  .agenda-prog {
    display: block;
    height: 3px;
    margin-top: 4px;
    border-radius: 2px;
    background: var(--divider-color);
    overflow: hidden;
  }
  .agenda-prog > span {
    display: block;
    height: 100%;
  }
  .maplink {
    margin-left: 8px;
    font-size: 11px;
    color: var(--primary-color);
    text-decoration: none;
  }
  .maplink:hover {
    text-decoration: underline;
  }
  /* week */
  .weekwrap {
    overflow: auto;
    max-height: var(--fb-week-max-height, 60vh);
  }
  .weekgrid {
    display: grid;
  }
  .corner {
    position: sticky;
    left: 0;
    top: 0;
    z-index: 6;
    background: var(--card-background-color, var(--ha-card-background));
    border-bottom: 1px solid var(--divider-color);
  }
  .wphead {
    position: sticky;
    top: 0;
    z-index: 5;
    background: var(--card-background-color, var(--ha-card-background));
    border-bottom: 1px solid var(--divider-color);
    border-left: 1px solid var(--divider-color);
    padding: 8px 6px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 600;
  }
  .wphead .avatar {
    width: 28px;
    height: 28px;
  }
  .wday {
    position: sticky;
    left: 0;
    z-index: 4;
    background: var(--card-background-color, var(--ha-card-background));
    border-right: 1px solid var(--divider-color);
    border-bottom: 1px solid var(--divider-color);
    padding: 8px;
    cursor: pointer;
    display: flex;
    align-items: center;
    font-size: 12.5px;
  }
  .wday .wdname {
    display: inline-flex;
    flex-direction: column;
    line-height: 1.15;
  }
  .wday .wdname small {
    font-size: 11px;
    opacity: 0.75;
    font-variant-numeric: tabular-nums;
  }
  .wcell {
    min-height: 70px;
    border-left: 1px solid var(--divider-color);
    border-bottom: 1px solid var(--divider-color);
    padding: 4px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .wcell.creatable {
    cursor: copy;
  }
  .wday.today,
  .wcell.today {
    background: color-mix(in srgb, var(--fb-accent) 8%, transparent);
  }
  .wchip {
    border-radius: var(--fb-radius-sm);
    padding: 3px 5px;
    display: flex;
    align-items: center;
    gap: 4px;
    overflow: hidden;
    cursor: pointer;
  }
  .wchip span {
    font-size: var(--fb-chip-size);
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .wchip small {
    margin-left: auto;
    font-size: 8.5px;
    color: var(--fb-soft-text);
    font-variant-numeric: tabular-nums;
  }
  /* focus visibility for a11y */
  button:focus-visible,
  .event:focus-visible,
  .wchip:focus-visible,
  .adchip:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }
  /* dialog */
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 99;
    padding: 16px;
  }
  .dialog {
    background: var(--card-background-color, var(--ha-card-background, #fff));
    color: var(--primary-text-color);
    border-radius: 14px;
    padding: 16px;
    width: 100%;
    max-width: 420px;
    max-height: 90vh;
    overflow: auto;
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
    box-sizing: border-box;
  }
  .dlg-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: 600;
    font-size: 16px;
  }
  .dlg-cal {
    font-size: 12px;
    color: var(--secondary-text-color);
    margin: 2px 0 10px;
  }
  .icon {
    border: none;
    background: transparent;
    color: var(--secondary-text-color);
    cursor: pointer;
    font-size: 16px;
  }
  .fld {
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-bottom: 10px;
  }
  .fld > span {
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  /* Start and end sit side by side only while both actually fit. A flex item
       defaults to min-width: auto, so without the wrap the end field used to be
       pushed out past the dialog edge. How wide a datetime-local control is
       depends on the BROWSER locale (a 12-hour "09:50 AM" needs noticeably more
       room than "09:50"), so the breakpoint cannot be a fixed pixel value -
       min-content lets the browser decide and the row stacks when it must. */
  .row > .fld {
    flex: 1 1 auto;
    min-width: min-content;
  }
  .row .fld {
    flex: 1;
  }
  input,
  textarea,
  select {
    font: inherit;
    font-size: 14px;
    color: var(--primary-text-color);
    background: var(--secondary-background-color);
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    padding: 8px 10px;
    box-sizing: border-box;
    width: 100%;
  }
  input:disabled,
  textarea:disabled {
    opacity: 0.7;
  }
  .recur {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    margin-bottom: 10px;
    padding: 8px 10px;
    border-radius: 8px;
    background: var(--secondary-background-color);
  }
  .recur-label {
    font-size: 12px;
    color: var(--secondary-text-color);
    width: 100%;
  }
  .recur-opt {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    cursor: pointer;
  }
  .recur-opt input {
    width: auto;
  }
  .chk {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
    font-size: 13px;
  }
  .chk input {
    width: auto;
  }
  .ro-note {
    font-size: 12px;
    color: var(--secondary-text-color);
    background: var(--secondary-background-color);
    border-radius: 8px;
    padding: 8px 10px;
    margin-bottom: 10px;
  }
  .dlg-error {
    font-size: 12.5px;
    color: var(--error-color, #ff5252);
    margin-bottom: 10px;
  }
  .dlg-qr {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
  }
  .qrbtns {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
  }
  .qrbtns button {
    border: 2px solid transparent;
    border-radius: 8px;
    padding: 6px 12px;
    cursor: pointer;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
  }
  .qrbtns button[aria-pressed="true"] {
    border-color: var(--fb-accent, var(--primary-color));
  }
  .qrcode {
    width: min(220px, 70vw);
    height: auto;
    border-radius: 8px;
  }
  .qrhint {
    font-size: 13px;
    color: var(--secondary-text-color);
    text-align: center;
  }
  .dlg-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
  }
  .dlg-actions .spacer {
    flex: 1;
  }
  .dlg-actions button {
    border: none;
    border-radius: 8px;
    padding: 8px 14px;
    cursor: pointer;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
  }
  .primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .ghost {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }
  .danger {
    background: var(--error-color, #ff5252);
    color: #fff;
  }
  button:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;
