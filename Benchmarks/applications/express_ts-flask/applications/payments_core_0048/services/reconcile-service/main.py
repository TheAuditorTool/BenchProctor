import os
from flask import Flask

from reconcile_batch import bp as reconcile_batch_bp
from audit_dispute import bp as audit_dispute_bp
from enrich_receipt import bp as enrich_receipt_bp
from normalize_policy import bp as normalize_policy_bp
from validate_receipt import bp as validate_receipt_bp
from fetch_roster import bp as fetch_roster_bp
from prune_schedule import bp as prune_schedule_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(reconcile_batch_bp)
    app.register_blueprint(audit_dispute_bp)
    app.register_blueprint(enrich_receipt_bp)
    app.register_blueprint(normalize_policy_bp)
    app.register_blueprint(validate_receipt_bp)
    app.register_blueprint(fetch_roster_bp)
    app.register_blueprint(prune_schedule_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
