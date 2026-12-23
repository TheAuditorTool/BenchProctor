import os
from flask import Flask

from reorder_plan import bp as reorder_plan_bp
from rotate_header import bp as rotate_header_bp
from publish_checkpoint import bp as publish_checkpoint_bp
from audit_allocation import bp as audit_allocation_bp
from rotate_summary import bp as rotate_summary_bp
from verify_threshold import bp as verify_threshold_bp
from collect_receipt import bp as collect_receipt_bp
from rotate_report import bp as rotate_report_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(reorder_plan_bp)
    app.register_blueprint(rotate_header_bp)
    app.register_blueprint(publish_checkpoint_bp)
    app.register_blueprint(audit_allocation_bp)
    app.register_blueprint(rotate_summary_bp)
    app.register_blueprint(verify_threshold_bp)
    app.register_blueprint(collect_receipt_bp)
    app.register_blueprint(rotate_report_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
