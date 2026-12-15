import os
from flask import Flask

from recovery_start import bp as recovery_start_bp
from render_checkpoint import bp as render_checkpoint_bp
from merge_bundle import bp as merge_bundle_bp
from archive_snapshot import bp as archive_snapshot_bp
from archive_token import bp as archive_token_bp
from enrich_ledger import bp as enrich_ledger_bp
from validate_profile import bp as validate_profile_bp
from summarize_consent import bp as summarize_consent_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (recovery_start_bp, render_checkpoint_bp, merge_bundle_bp, archive_snapshot_bp, archive_token_bp, enrich_ledger_bp, validate_profile_bp, summarize_consent_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
