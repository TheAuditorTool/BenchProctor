import os
from flask import Flask

from mandate_register import bp as mandate_register_bp
from archive_window import bp as archive_window_bp
from publish_checkpoint import bp as publish_checkpoint_bp
from normalize_manifest import bp as normalize_manifest_bp
from merge_payout import bp as merge_payout_bp
from render_digest import bp as render_digest_bp
from reconcile_threshold import bp as reconcile_threshold_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (mandate_register_bp, archive_window_bp, publish_checkpoint_bp, normalize_manifest_bp, merge_payout_bp, render_digest_bp, reconcile_threshold_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
