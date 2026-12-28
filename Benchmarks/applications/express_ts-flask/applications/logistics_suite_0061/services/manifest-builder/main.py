import os
from flask import Flask

from manifest_build import bp as manifest_build_bp
from collect_checkpoint import bp as collect_checkpoint_bp
from merge_record import bp as merge_record_bp
from export_window import bp as export_window_bp
from build_schedule import bp as build_schedule_bp
from rotate_config import bp as rotate_config_bp
from archive_ledger import bp as archive_ledger_bp
from reconcile_threshold import bp as reconcile_threshold_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(manifest_build_bp)
    app.register_blueprint(collect_checkpoint_bp)
    app.register_blueprint(merge_record_bp)
    app.register_blueprint(export_window_bp)
    app.register_blueprint(build_schedule_bp)
    app.register_blueprint(rotate_config_bp)
    app.register_blueprint(archive_ledger_bp)
    app.register_blueprint(reconcile_threshold_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
