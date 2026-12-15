import os
from flask import Flask

from consent_record import bp as consent_record_bp
from enrich_digest import bp as enrich_digest_bp
from validate_checkpoint import bp as validate_checkpoint_bp
from verify_session import bp as verify_session_bp
from publish_consent import bp as publish_consent_bp
from collect_report import bp as collect_report_bp
from resolve_index import bp as resolve_index_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(consent_record_bp)
    app.register_blueprint(enrich_digest_bp)
    app.register_blueprint(validate_checkpoint_bp)
    app.register_blueprint(verify_session_bp)
    app.register_blueprint(publish_consent_bp)
    app.register_blueprint(collect_report_bp)
    app.register_blueprint(resolve_index_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
