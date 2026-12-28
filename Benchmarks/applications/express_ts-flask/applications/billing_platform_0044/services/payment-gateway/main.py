import os
from flask import Flask

from payment_capture import bp as payment_capture_bp
from normalize_invoice import bp as normalize_invoice_bp
from validate_checkpoint import bp as validate_checkpoint_bp
from prune_snapshot import bp as prune_snapshot_bp
from render_config import bp as render_config_bp
from export_dunning import bp as export_dunning_bp
from collect_bundle import bp as collect_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (payment_capture_bp, normalize_invoice_bp, validate_checkpoint_bp, prune_snapshot_bp, render_config_bp, export_dunning_bp, collect_bundle_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
