import os
from flask import Flask

from preview_render import bp as preview_render_bp
from archive_roster import bp as archive_roster_bp
from compact_threshold import bp as compact_threshold_bp
from export_schedule import bp as export_schedule_bp
from annotate_batch import bp as annotate_batch_bp
from summarize_batch import bp as summarize_batch_bp
from merge_ledger import bp as merge_ledger_bp
from normalize_checkpoint import bp as normalize_checkpoint_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (preview_render_bp, archive_roster_bp, compact_threshold_bp, export_schedule_bp, annotate_batch_bp, summarize_batch_bp, merge_ledger_bp, normalize_checkpoint_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
