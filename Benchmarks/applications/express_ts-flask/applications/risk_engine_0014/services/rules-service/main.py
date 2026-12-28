import os
from flask import Flask

from rule_evaluate import bp as rule_evaluate_bp
from validate_record import bp as validate_record_bp
from validate_window import bp as validate_window_bp
from fetch_decision import bp as fetch_decision_bp
from resolve_threshold import bp as resolve_threshold_bp
from publish_decision import bp as publish_decision_bp
from reconcile_batch import bp as reconcile_batch_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(rule_evaluate_bp)
    app.register_blueprint(validate_record_bp)
    app.register_blueprint(validate_window_bp)
    app.register_blueprint(fetch_decision_bp)
    app.register_blueprint(resolve_threshold_bp)
    app.register_blueprint(publish_decision_bp)
    app.register_blueprint(reconcile_batch_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
