import os
from flask import Flask

from share_grant import bp as share_grant_bp
from format_ledger import bp as format_ledger_bp
from enrich_digest import bp as enrich_digest_bp
from export_config import bp as export_config_bp
from audit_checkpoint import bp as audit_checkpoint_bp
from audit_report import bp as audit_report_bp
from build_window import bp as build_window_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(share_grant_bp)
    app.register_blueprint(format_ledger_bp)
    app.register_blueprint(enrich_digest_bp)
    app.register_blueprint(export_config_bp)
    app.register_blueprint(audit_checkpoint_bp)
    app.register_blueprint(audit_report_bp)
    app.register_blueprint(build_window_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
