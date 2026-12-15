import os
from flask import Flask

from stock_adjust import bp as stock_adjust_bp
from summarize_schedule import bp as summarize_schedule_bp
from compact_bundle import bp as compact_bundle_bp
from validate_config import bp as validate_config_bp
from audit_roster import bp as audit_roster_bp
from prune_summary import bp as prune_summary_bp
from verify_ledger import bp as verify_ledger_bp
from render_manifest import bp as render_manifest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (stock_adjust_bp, summarize_schedule_bp, compact_bundle_bp, validate_config_bp, audit_roster_bp, prune_summary_bp, verify_ledger_bp, render_manifest_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
