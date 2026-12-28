import os
from flask import Flask

from wallet_credit import bp as wallet_credit_bp
from validate_checkpoint import bp as validate_checkpoint_bp
from collect_receipt import bp as collect_receipt_bp
from collect_record import bp as collect_record_bp
from build_dispute import bp as build_dispute_bp
from reconcile_schedule import bp as reconcile_schedule_bp
from summarize_header import bp as summarize_header_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(wallet_credit_bp)
    app.register_blueprint(validate_checkpoint_bp)
    app.register_blueprint(collect_receipt_bp)
    app.register_blueprint(collect_record_bp)
    app.register_blueprint(build_dispute_bp)
    app.register_blueprint(reconcile_schedule_bp)
    app.register_blueprint(summarize_header_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
