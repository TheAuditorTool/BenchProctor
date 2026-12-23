import os
from flask import Flask

from environment_register import bp as environment_register_bp
from archive_bundle import bp as archive_bundle_bp
from validate_threshold import bp as validate_threshold_bp
from export_release import bp as export_release_bp
from normalize_summary import bp as normalize_summary_bp
from normalize_profile import bp as normalize_profile_bp
from load_snapshot import bp as load_snapshot_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(environment_register_bp)
    app.register_blueprint(archive_bundle_bp)
    app.register_blueprint(validate_threshold_bp)
    app.register_blueprint(export_release_bp)
    app.register_blueprint(normalize_summary_bp)
    app.register_blueprint(normalize_profile_bp)
    app.register_blueprint(load_snapshot_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
