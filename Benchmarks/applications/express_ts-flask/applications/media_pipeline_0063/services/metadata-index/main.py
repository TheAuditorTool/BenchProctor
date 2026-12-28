import os
from flask import Flask

from metadata_index import bp as metadata_index_bp
from rotate_config import bp as rotate_config_bp
from load_rendition import bp as load_rendition_bp
from resolve_config import bp as resolve_config_bp
from verify_policy import bp as verify_policy_bp
from render_snapshot import bp as render_snapshot_bp
from fetch_window import bp as fetch_window_bp
from fetch_index import bp as fetch_index_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(metadata_index_bp)
    app.register_blueprint(rotate_config_bp)
    app.register_blueprint(load_rendition_bp)
    app.register_blueprint(resolve_config_bp)
    app.register_blueprint(verify_policy_bp)
    app.register_blueprint(render_snapshot_bp)
    app.register_blueprint(fetch_window_bp)
    app.register_blueprint(fetch_index_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
