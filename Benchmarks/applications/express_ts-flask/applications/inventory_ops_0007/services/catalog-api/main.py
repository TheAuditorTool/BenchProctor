import os
from flask import Flask

from sku_lookup import bp as sku_lookup_bp
from render_policy import bp as render_policy_bp
from normalize_receipt import bp as normalize_receipt_bp
from verify_record import bp as verify_record_bp
from export_record import bp as export_record_bp
from fetch_roster import bp as fetch_roster_bp
from enrich_allocation import bp as enrich_allocation_bp
from audit_batch import bp as audit_batch_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(sku_lookup_bp)
    app.register_blueprint(render_policy_bp)
    app.register_blueprint(normalize_receipt_bp)
    app.register_blueprint(verify_record_bp)
    app.register_blueprint(export_record_bp)
    app.register_blueprint(fetch_roster_bp)
    app.register_blueprint(enrich_allocation_bp)
    app.register_blueprint(audit_batch_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
