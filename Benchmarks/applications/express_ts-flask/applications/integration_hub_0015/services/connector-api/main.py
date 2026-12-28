import os
from flask import Flask

from connector_invoke import bp as connector_invoke_bp
from collect_snapshot import bp as collect_snapshot_bp
from load_header import bp as load_header_bp
from rotate_threshold import bp as rotate_threshold_bp
from verify_window import bp as verify_window_bp
from reconcile_schedule import bp as reconcile_schedule_bp
from annotate_policy import bp as annotate_policy_bp
from merge_profile import bp as merge_profile_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(connector_invoke_bp)
    app.register_blueprint(collect_snapshot_bp)
    app.register_blueprint(load_header_bp)
    app.register_blueprint(rotate_threshold_bp)
    app.register_blueprint(verify_window_bp)
    app.register_blueprint(reconcile_schedule_bp)
    app.register_blueprint(annotate_policy_bp)
    app.register_blueprint(merge_profile_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
