import os
from flask import Flask

from caption_extract import bp as caption_extract_bp
from enrich_policy import bp as enrich_policy_bp
from resolve_snapshot import bp as resolve_snapshot_bp
from rotate_ledger import bp as rotate_ledger_bp
from export_threshold import bp as export_threshold_bp
from verify_asset import bp as verify_asset_bp
from prune_config import bp as prune_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (caption_extract_bp, enrich_policy_bp, resolve_snapshot_bp, rotate_ledger_bp, export_threshold_bp, verify_asset_bp, prune_config_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
