import os
from flask import Flask

from archive_store import bp as archive_store_bp
from format_schedule import bp as format_schedule_bp
from publish_window import bp as publish_window_bp
from publish_schedule import bp as publish_schedule_bp
from prune_digest import bp as prune_digest_bp
from load_checkpoint import bp as load_checkpoint_bp
from summarize_snapshot import bp as summarize_snapshot_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(archive_store_bp)
    app.register_blueprint(format_schedule_bp)
    app.register_blueprint(publish_window_bp)
    app.register_blueprint(publish_schedule_bp)
    app.register_blueprint(prune_digest_bp)
    app.register_blueprint(load_checkpoint_bp)
    app.register_blueprint(summarize_snapshot_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
