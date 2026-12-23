import os
from flask import Flask

from message_publish import bp as message_publish_bp
from normalize_window import bp as normalize_window_bp
from resolve_batch import bp as resolve_batch_bp
from render_snapshot import bp as render_snapshot_bp
from load_window import bp as load_window_bp
from fetch_threshold import bp as fetch_threshold_bp
from render_manifest import bp as render_manifest_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(message_publish_bp)
    app.register_blueprint(normalize_window_bp)
    app.register_blueprint(resolve_batch_bp)
    app.register_blueprint(render_snapshot_bp)
    app.register_blueprint(load_window_bp)
    app.register_blueprint(fetch_threshold_bp)
    app.register_blueprint(render_manifest_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
