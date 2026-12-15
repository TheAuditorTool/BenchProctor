import os
from flask import Flask

from secret_fetch import bp as secret_fetch_bp
from render_threshold import bp as render_threshold_bp
from enrich_digest import bp as enrich_digest_bp
from merge_threshold import bp as merge_threshold_bp
from summarize_bundle import bp as summarize_bundle_bp
from normalize_checkpoint import bp as normalize_checkpoint_bp
from format_snapshot import bp as format_snapshot_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(secret_fetch_bp)
    app.register_blueprint(render_threshold_bp)
    app.register_blueprint(enrich_digest_bp)
    app.register_blueprint(merge_threshold_bp)
    app.register_blueprint(summarize_bundle_bp)
    app.register_blueprint(normalize_checkpoint_bp)
    app.register_blueprint(format_snapshot_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
