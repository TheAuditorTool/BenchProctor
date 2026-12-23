import os
from flask import Flask

from approval_request import bp as approval_request_bp
from normalize_digest import bp as normalize_digest_bp
from export_batch import bp as export_batch_bp
from audit_canary import bp as audit_canary_bp
from archive_threshold import bp as archive_threshold_bp
from render_report import bp as render_report_bp
from collect_header import bp as collect_header_bp
from format_bundle import bp as format_bundle_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(approval_request_bp)
    app.register_blueprint(normalize_digest_bp)
    app.register_blueprint(export_batch_bp)
    app.register_blueprint(audit_canary_bp)
    app.register_blueprint(archive_threshold_bp)
    app.register_blueprint(render_report_bp)
    app.register_blueprint(collect_header_bp)
    app.register_blueprint(format_bundle_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
