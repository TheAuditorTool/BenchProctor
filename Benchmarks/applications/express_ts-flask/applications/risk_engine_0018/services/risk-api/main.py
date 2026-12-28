import os
from flask import Flask

from risk_score import bp as risk_score_bp
from load_rule import bp as load_rule_bp
from resolve_snapshot import bp as resolve_snapshot_bp
from merge_decision import bp as merge_decision_bp
from merge_case import bp as merge_case_bp
from compact_digest import bp as compact_digest_bp
from compact_schedule import bp as compact_schedule_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(risk_score_bp)
    app.register_blueprint(load_rule_bp)
    app.register_blueprint(resolve_snapshot_bp)
    app.register_blueprint(merge_decision_bp)
    app.register_blueprint(merge_case_bp)
    app.register_blueprint(compact_digest_bp)
    app.register_blueprint(compact_schedule_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
