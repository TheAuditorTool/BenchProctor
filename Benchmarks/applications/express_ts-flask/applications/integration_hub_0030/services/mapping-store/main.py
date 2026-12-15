import os
from flask import Flask

from field_mapping import bp as field_mapping_bp
from format_webhook import bp as format_webhook_bp
from fetch_receipt import bp as fetch_receipt_bp
from load_snapshot import bp as load_snapshot_bp
from reconcile_record import bp as reconcile_record_bp
from enrich_webhook import bp as enrich_webhook_bp
from format_connector import bp as format_connector_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(field_mapping_bp)
    app.register_blueprint(format_webhook_bp)
    app.register_blueprint(fetch_receipt_bp)
    app.register_blueprint(load_snapshot_bp)
    app.register_blueprint(reconcile_record_bp)
    app.register_blueprint(enrich_webhook_bp)
    app.register_blueprint(format_connector_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
