import os
from flask import Flask

from ticket_route import bp as ticket_route_bp
from summarize_threshold import bp as summarize_threshold_bp
from merge_report import bp as merge_report_bp
from format_profile import bp as format_profile_bp
from validate_digest import bp as validate_digest_bp
from summarize_config import bp as summarize_config_bp
from reconcile_manifest import bp as reconcile_manifest_bp
from export_escalation import bp as export_escalation_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(ticket_route_bp)
    app.register_blueprint(summarize_threshold_bp)
    app.register_blueprint(merge_report_bp)
    app.register_blueprint(format_profile_bp)
    app.register_blueprint(validate_digest_bp)
    app.register_blueprint(summarize_config_bp)
    app.register_blueprint(reconcile_manifest_bp)
    app.register_blueprint(export_escalation_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
