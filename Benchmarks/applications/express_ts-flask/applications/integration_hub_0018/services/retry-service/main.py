import os
from flask import Flask

from retry_queue import bp as retry_queue_bp
from collect_window import bp as collect_window_bp
from fetch_snapshot import bp as fetch_snapshot_bp
from enrich_config import bp as enrich_config_bp
from resolve_profile import bp as resolve_profile_bp
from prune_connector import bp as prune_connector_bp
from load_report import bp as load_report_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(retry_queue_bp)
    app.register_blueprint(collect_window_bp)
    app.register_blueprint(fetch_snapshot_bp)
    app.register_blueprint(enrich_config_bp)
    app.register_blueprint(resolve_profile_bp)
    app.register_blueprint(prune_connector_bp)
    app.register_blueprint(load_report_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
