import os
from flask import Flask

from secret_fetch import bp as secret_fetch_bp
from prune_receipt import bp as prune_receipt_bp
from normalize_checkpoint import bp as normalize_checkpoint_bp
from reconcile_bundle import bp as reconcile_bundle_bp
from export_manifest import bp as export_manifest_bp
from format_bundle import bp as format_bundle_bp
from summarize_batch import bp as summarize_batch_bp
from export_roster import bp as export_roster_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(secret_fetch_bp)
    app.register_blueprint(prune_receipt_bp)
    app.register_blueprint(normalize_checkpoint_bp)
    app.register_blueprint(reconcile_bundle_bp)
    app.register_blueprint(export_manifest_bp)
    app.register_blueprint(format_bundle_bp)
    app.register_blueprint(summarize_batch_bp)
    app.register_blueprint(export_roster_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
