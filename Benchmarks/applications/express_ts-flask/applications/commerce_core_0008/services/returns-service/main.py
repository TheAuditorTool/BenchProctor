import os
from flask import Flask

from return_request import bp as return_request_bp
from normalize_schedule import bp as normalize_schedule_bp
from validate_ledger import bp as validate_ledger_bp
from normalize_snapshot import bp as normalize_snapshot_bp
from normalize_fulfillment import bp as normalize_fulfillment_bp
from verify_config import bp as verify_config_bp
from compact_policy import bp as compact_policy_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(return_request_bp)
    app.register_blueprint(normalize_schedule_bp)
    app.register_blueprint(validate_ledger_bp)
    app.register_blueprint(normalize_snapshot_bp)
    app.register_blueprint(normalize_fulfillment_bp)
    app.register_blueprint(verify_config_bp)
    app.register_blueprint(compact_policy_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
