import os
from flask import Flask

from archive_store import bp as archive_store_bp
from prune_profile import bp as prune_profile_bp
from render_digest import bp as render_digest_bp
from validate_profile import bp as validate_profile_bp
from enrich_config import bp as enrich_config_bp
from prune_report import bp as prune_report_bp
from collect_receipt import bp as collect_receipt_bp
from collect_conversion import bp as collect_conversion_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(archive_store_bp)
    app.register_blueprint(prune_profile_bp)
    app.register_blueprint(render_digest_bp)
    app.register_blueprint(validate_profile_bp)
    app.register_blueprint(enrich_config_bp)
    app.register_blueprint(prune_report_bp)
    app.register_blueprint(collect_receipt_bp)
    app.register_blueprint(collect_conversion_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
