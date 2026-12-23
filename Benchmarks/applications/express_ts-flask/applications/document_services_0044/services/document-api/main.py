import os
from flask import Flask

from document_upload import bp as document_upload_bp
from annotate_record import bp as annotate_record_bp
from collect_receipt import bp as collect_receipt_bp
from export_manifest import bp as export_manifest_bp
from format_summary import bp as format_summary_bp
from collect_threshold import bp as collect_threshold_bp
from rotate_record import bp as rotate_record_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(document_upload_bp)
    app.register_blueprint(annotate_record_bp)
    app.register_blueprint(collect_receipt_bp)
    app.register_blueprint(export_manifest_bp)
    app.register_blueprint(format_summary_bp)
    app.register_blueprint(collect_threshold_bp)
    app.register_blueprint(rotate_record_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
