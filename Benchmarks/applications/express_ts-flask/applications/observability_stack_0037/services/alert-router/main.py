import os
from flask import Flask

from alert_route import bp as alert_route_bp
from archive_config import bp as archive_config_bp
from reconcile_batch import bp as reconcile_batch_bp
from normalize_window import bp as normalize_window_bp
from rotate_config import bp as rotate_config_bp
from archive_schedule import bp as archive_schedule_bp
from validate_roster import bp as validate_roster_bp
from merge_policy import bp as merge_policy_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(alert_route_bp)
    app.register_blueprint(archive_config_bp)
    app.register_blueprint(reconcile_batch_bp)
    app.register_blueprint(normalize_window_bp)
    app.register_blueprint(rotate_config_bp)
    app.register_blueprint(archive_schedule_bp)
    app.register_blueprint(validate_roster_bp)
    app.register_blueprint(merge_policy_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
