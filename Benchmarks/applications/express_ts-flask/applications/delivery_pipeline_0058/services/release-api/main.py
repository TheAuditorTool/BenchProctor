import os
from flask import Flask

from release_cut import bp as release_cut_bp
from fetch_batch import bp as fetch_batch_bp
from collect_batch import bp as collect_batch_bp
from resolve_summary import bp as resolve_summary_bp
from archive_digest import bp as archive_digest_bp
from resolve_batch import bp as resolve_batch_bp
from verify_report import bp as verify_report_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(release_cut_bp)
    app.register_blueprint(fetch_batch_bp)
    app.register_blueprint(collect_batch_bp)
    app.register_blueprint(resolve_summary_bp)
    app.register_blueprint(archive_digest_bp)
    app.register_blueprint(resolve_batch_bp)
    app.register_blueprint(verify_report_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
