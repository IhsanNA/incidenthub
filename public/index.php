<?php

declare(strict_types=1);

try {
    require dirname(__DIR__) . '/app/bootstrap.php';

    // Lerd may dispatch unknown paths to this shell. Hash routes never reach PHP.
    $path = explode('?', $_SERVER['REQUEST_URI'], 2)[0];
    if (!in_array($path, ['/', '/index.php'], true)) {
        http_response_code(404);
        header('Content-Type: text/plain; charset=utf-8');
        exit('Page not found.');
    }
    if (!in_array($_SERVER['REQUEST_METHOD'], ['GET', 'HEAD'], true)) {
        http_response_code(405);
        header('Allow: GET, HEAD');
        exit('Method not allowed.');
    }
} catch (Throwable) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=utf-8');
    exit('Application unavailable.');
}

$icons = '/assets/vendor/lucide/0.468.0/icons/';
$levels = ['Critical', 'High', 'Medium', 'Low'];
$stages = ['Reported', 'Investigating', 'Identified', 'Monitoring', 'Resolved'];
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Component library · IncidentHub</title>
  <link rel="icon" href="/assets/images/brand/favicon.svg">
  <script src="/assets/js/core/appearance.js"></script>
  <link rel="stylesheet" href="/assets/vendor/bootstrap/5.3.8/css/bootstrap.min.css">
  <?php foreach (['tokens', 'base', 'layout', 'components', 'foundation'] as $sheet) : ?>
    <link rel="stylesheet" href="/assets/css/<?= $sheet ?>.css">
  <?php endforeach; ?>
  <script type="module" src="/assets/js/app.js"></script>
</head>
<body>
  <a class="visually-hidden-focusable" href="#main">Skip to content</a>
  <header>
    <div class="ih-wrap ih-bar">
      <div class="ih-brand">
        <img src="/assets/images/brand/resolution-flow.svg" width="38" height="38" alt="">
        IncidentHub
      </div>
      <fieldset class="ih-themes">
        <legend class="visually-hidden">Appearance</legend>
        <?php foreach (['system' => 'monitor', 'light' => 'sun', 'dark' => 'moon'] as $mode => $icon) : ?>
          <label>
            <input class="visually-hidden" type="radio" name="theme" value="<?= $mode ?>">
            <span><img src="<?= $icons . $icon ?>.svg" alt=""><?= ucfirst($mode) ?></span>
          </label>
        <?php endforeach; ?>
      </fieldset>
    </div>
  </header>
  <main id="main" class="ih-wrap">
    <div class="ih-intro">
      <div>
        <p class="ih-kicker">Foundation preview</p>
        <h1>Component library</h1>
        <p>Explore sample interface elements. Changes here stay in this preview.</p>
      </div>
      <div class="ih-palette" aria-label="Indigo palette" role="img">
        <?php foreach (['wash', 'soft', 'accent', 'primary', 'hover', 'deep'] as $tone) : ?>
          <span class="ih-<?= $tone ?>"></span>
        <?php endforeach; ?>
      </div>
    </div>
    <section class="ih-panel ih-flow">
      <h2>Incident lifecycle</h2>
      <p>Primary path from the first report to resolution.</p>
      <ol>
        <?php foreach ($stages as $index => $stage) : ?>
          <li><span class="ih-step"><?= sprintf('%02d', $index + 1) ?></span><?= $stage ?></li>
        <?php endforeach; ?>
      </ol>
    </section>
    <div class="ih-grid">
      <section class="ih-panel">
        <h2>Alert composer</h2>
        <p>Try the form controls and preview a message below.</p>
        <form id="composer">
          <label for="message">Message</label>
          <input class="form-control" id="message" required maxlength="96" pattern=".*\S.*"
                 value="Check the selected severity before continuing.">
          <label for="tone">Alert type</label>
          <select class="form-select" id="tone">
            <option value="warning">Warning</option>
            <option value="success">Success</option>
          </select>
          <div class="d-flex flex-wrap gap-2">
            <button class="btn ih-primary" type="submit">Preview alert</button>
            <button class="btn ih-secondary" type="reset">Reset</button>
          </div>
        </form>
        <div class="ih-notice" role="status" aria-live="polite">
          <img src="<?= $icons ?>triangle-alert.svg" alt="">
          <img src="<?= $icons ?>circle-check.svg" alt="" hidden>
          <div><strong>Warning</strong><p>Check the selected severity before continuing.</p></div>
        </div>
      </section>
      <div class="ih-stack">
        <section class="ih-panel">
          <h2>Severity badges</h2>
          <p>Each level pairs a code with a plain-language label.</p>
          <ul class="ih-badges">
            <?php foreach ($levels as $i => $level) : ?>
              <li><span>SEV<?= $i + 1 ?></span><?= $level ?></li>
            <?php endforeach; ?>
          </ul>
        </section>
        <section class="ih-panel ih-type">
          <h2>Typography</h2>
          <div><span>Inter</span><strong>Report. Respond. Resolve.</strong></div>
          <div><span>JetBrains Mono</span><code>INC-YYYY-000001</code></div>
        </section>
      </div>
    </div>
  </main>
  <footer class="ih-wrap">IncidentHub · IT Incident Management System</footer>
</body>
</html>
