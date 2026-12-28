import os
from flask import Flask

from artifact_publish import bp as artifact_publish_bp
from format_report import bp as format_report_bp
from archive_receipt import bp as archive_receipt_bp
from format_window import bp as format_window_bp
from load_index import bp as load_index_bp
from format_artifact import bp as format_artifact_bp
from render_record import bp as render_record_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(artifact_publish_bp)
    app.register_blueprint(format_report_bp)
    app.register_blueprint(archive_receipt_bp)
    app.register_blueprint(format_window_bp)
    app.register_blueprint(load_index_bp)
    app.register_blueprint(format_artifact_bp)
    app.register_blueprint(render_record_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
