import os
from flask import Flask

from watermark_apply import bp as watermark_apply_bp
from prune_record import bp as prune_record_bp
from publish_report import bp as publish_report_bp
from reconcile_record import bp as reconcile_record_bp
from merge_report import bp as merge_report_bp
from merge_summary import bp as merge_summary_bp
from normalize_snapshot import bp as normalize_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (watermark_apply_bp, prune_record_bp, publish_report_bp, reconcile_record_bp, merge_report_bp, merge_summary_bp, normalize_snapshot_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
