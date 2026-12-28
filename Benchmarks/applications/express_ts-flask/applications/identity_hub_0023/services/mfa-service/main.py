import os
from flask import Flask

from mfa_verify import bp as mfa_verify_bp
from validate_config import bp as validate_config_bp
from enrich_checkpoint import bp as enrich_checkpoint_bp
from audit_digest import bp as audit_digest_bp
from load_digest import bp as load_digest_bp
from build_summary import bp as build_summary_bp
from export_checkpoint import bp as export_checkpoint_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(mfa_verify_bp)
    app.register_blueprint(validate_config_bp)
    app.register_blueprint(enrich_checkpoint_bp)
    app.register_blueprint(audit_digest_bp)
    app.register_blueprint(load_digest_bp)
    app.register_blueprint(build_summary_bp)
    app.register_blueprint(export_checkpoint_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
