import "./style.css";
import { Game } from "./game/game";

const app = document.querySelector<HTMLDivElement>("#app")!;

app.innerHTML = `
  <div class="shell">
    <header class="titlebar">
      <div class="brand">Meadowside Farm</div>
      <div class="meta">
        <span data-day>Day 1</span>
        <span data-time>6:00 AM</span>
        <span data-gold>100g</span>
      </div>
    </header>
    <div class="game-stage">
      <canvas id="game" width="384" height="256"></canvas>
      <div class="hud">
        <div class="help" data-help>
          <div class="help-top">
            <h2>How to play</h2>
            <button class="dismiss" type="button" data-dismiss-help aria-label="Dismiss">×</button>
          </div>
          <div><kbd>WASD</kbd> / arrows move</div>
          <div><kbd>Space</kbd> / <kbd>E</kbd> use tool</div>
          <div><kbd>1-8</kbd> select bag slot</div>
          <div><kbd>Enter</kbd> sleep at home</div>
          <div><kbd>Q</kbd> shop at stall</div>
          <div style="margin-top:6px">Till → Plant → Water → Sleep → Harvest</div>
        </div>
        <div class="toast"></div>
        <div class="side-panel">
          <button class="btn" type="button" data-shop>Shop</button>
          <button class="btn primary" type="button" data-sleep>Sleep</button>
        </div>
        <div class="inventory"></div>
        <div class="mobile-pad">
          <button class="pad-btn up" type="button">▲</button>
          <button class="pad-btn left" type="button">◀</button>
          <button class="pad-btn right" type="button">▶</button>
          <button class="pad-btn down" type="button">▼</button>
        </div>
        <div class="action-pad">
          <button class="pad-btn" type="button" data-action>Use</button>
        </div>
      </div>
      <div class="shop-overlay">
        <div class="shop-card">
          <h2>Seed &amp; Crop Stall</h2>
          <p>Buy seeds with gold. Sell harvested crops to keep the farm going.</p>
          <div class="shop-list"></div>
          <button class="btn" type="button" data-close-shop>Close</button>
        </div>
      </div>
      <div class="start-overlay">
        <div class="start-card">
          <div class="logo">Meadowside Farm</div>
          <p class="tagline">A tiny cozy plot by the pond. Till the soil, plant seeds, water your crops, and sleep to watch them grow.</p>
          <button class="btn primary" type="button" data-start>Start farming</button>
          <p class="hint">You begin with a hoe, watering can, and a stash of seeds.</p>
        </div>
      </div>
    </div>
  </div>
`;

const canvas = app.querySelector<HTMLCanvasElement>("#game")!;
const game = new Game(canvas, app.querySelector(".shell")!);
game.start();
