import os
from flask import Flask

from asset_upload import bp as asset_upload_bp
from prune_record import bp as prune_record_bp
from collect_record import bp as collect_record_bp
from compact_schedule import bp as compact_schedule_bp
from load_index import bp as load_index_bp
from resolve_schedule import bp as resolve_schedule_bp
from format_snapshot import bp as format_snapshot_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(asset_upload_bp)
    app.register_blueprint(prune_record_bp)
    app.register_blueprint(collect_record_bp)
    app.register_blueprint(compact_schedule_bp)
    app.register_blueprint(load_index_bp)
    app.register_blueprint(resolve_schedule_bp)
    app.register_blueprint(format_snapshot_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
