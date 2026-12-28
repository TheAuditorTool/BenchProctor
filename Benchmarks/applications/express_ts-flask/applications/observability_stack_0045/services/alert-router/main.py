import os
from flask import Flask

from alert_route import bp as alert_route_bp
from summarize_summary import bp as summarize_summary_bp
from archive_policy import bp as archive_policy_bp
from annotate_manifest import bp as annotate_manifest_bp
from compact_alert import bp as compact_alert_bp
from normalize_threshold import bp as normalize_threshold_bp
from rotate_bundle import bp as rotate_bundle_bp
from validate_ledger import bp as validate_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (alert_route_bp, summarize_summary_bp, archive_policy_bp, annotate_manifest_bp, compact_alert_bp, normalize_threshold_bp, rotate_bundle_bp, validate_ledger_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
