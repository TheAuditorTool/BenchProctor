import os
from flask import Flask

from reconcile_batch import bp as reconcile_batch_bp
from audit_digest import bp as audit_digest_bp
from verify_summary import bp as verify_summary_bp
from export_receipt import bp as export_receipt_bp
from fetch_batch import bp as fetch_batch_bp
from publish_receipt import bp as publish_receipt_bp
from fetch_mandate import bp as fetch_mandate_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(reconcile_batch_bp)
    app.register_blueprint(audit_digest_bp)
    app.register_blueprint(verify_summary_bp)
    app.register_blueprint(export_receipt_bp)
    app.register_blueprint(fetch_batch_bp)
    app.register_blueprint(publish_receipt_bp)
    app.register_blueprint(fetch_mandate_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
