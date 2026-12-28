import os
from flask import Flask

from invoice_intake import bp as invoice_intake_bp
from format_record import bp as format_record_bp
from validate_report import bp as validate_report_bp
from normalize_receipt import bp as normalize_receipt_bp
from archive_schedule import bp as archive_schedule_bp
from verify_receipt import bp as verify_receipt_bp
from prune_profile import bp as prune_profile_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(invoice_intake_bp)
    app.register_blueprint(format_record_bp)
    app.register_blueprint(validate_report_bp)
    app.register_blueprint(normalize_receipt_bp)
    app.register_blueprint(archive_schedule_bp)
    app.register_blueprint(verify_receipt_bp)
    app.register_blueprint(prune_profile_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
