import os
from flask import Flask

from template_apply import bp as template_apply_bp
from archive_snapshot import bp as archive_snapshot_bp
from load_threshold import bp as load_threshold_bp
from reconcile_bundle import bp as reconcile_bundle_bp
from build_report import bp as build_report_bp
from summarize_header import bp as summarize_header_bp
from compact_threshold import bp as compact_threshold_bp
from fetch_schedule import bp as fetch_schedule_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(template_apply_bp)
app.register_blueprint(archive_snapshot_bp)
app.register_blueprint(load_threshold_bp)
app.register_blueprint(reconcile_bundle_bp)
app.register_blueprint(build_report_bp)
app.register_blueprint(summarize_header_bp)
app.register_blueprint(compact_threshold_bp)
app.register_blueprint(fetch_schedule_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
