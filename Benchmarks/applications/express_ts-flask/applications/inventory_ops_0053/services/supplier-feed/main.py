import os
from flask import Flask

from supplier_feed import bp as supplier_feed_bp
from verify_record import bp as verify_record_bp
from resolve_window import bp as resolve_window_bp
from archive_policy import bp as archive_policy_bp
from compact_reservation import bp as compact_reservation_bp
from verify_stock import bp as verify_stock_bp
from audit_header import bp as audit_header_bp
from archive_schedule import bp as archive_schedule_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(supplier_feed_bp)
    app.register_blueprint(verify_record_bp)
    app.register_blueprint(resolve_window_bp)
    app.register_blueprint(archive_policy_bp)
    app.register_blueprint(compact_reservation_bp)
    app.register_blueprint(verify_stock_bp)
    app.register_blueprint(audit_header_bp)
    app.register_blueprint(archive_schedule_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
