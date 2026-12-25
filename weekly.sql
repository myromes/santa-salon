CREATE VIEW IF NOT EXISTS last_7_days AS
SELECT coalesce(sum(opens),0) AS opens, coalesce(sum(played),0) AS played,
  round(100.0*sum(played)/nullif(sum(opens),0),1) AS play_pct,
  sum(selfies) AS selfies, round(100.0*sum(selfies)/nullif(sum(opens),0),1) AS selfie_pct,
  sum(downloads) AS downloads, sum(share_attempts) AS share_attempts, sum(native_shares) AS native_shares,
  sum(trim) AS trim, sum(grow) AS grow, sum(color) AS color, sum(styles) AS styles,
  sum(dryer) AS dryer, sum(wear) AS wear, sum(decor) AS decor, sum(scenes) AS scenes,
  sum(surprise) AS surprise, sum(undo) AS undo, sum(reset) AS reset,
  sum(scissors) AS scissors, sum(trimmer) AS trimmer, sum(razor) AS razor, sum(outfits) AS outfits
FROM daily_usage WHERE day_utc >= date('now','-6 days');
