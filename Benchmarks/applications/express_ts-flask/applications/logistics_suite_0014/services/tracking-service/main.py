import os
from flask import Flask

from tracking_poll import bp as tracking_poll_bp
from summarize_bundle import bp as summarize_bundle_bp
from validate_threshold import bp as validate_threshold_bp
from enrich_header import bp as enrich_header_bp
from resolve_header import bp as resolve_header_bp
from enrich_record import bp as enrich_record_bp
from resolve_config import bp as resolve_config_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(tracking_poll_bp)
    app.register_blueprint(summarize_bundle_bp)
    app.register_blueprint(validate_threshold_bp)
    app.register_blueprint(enrich_header_bp)
    app.register_blueprint(resolve_header_bp)
    app.register_blueprint(enrich_record_bp)
    app.register_blueprint(resolve_config_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
