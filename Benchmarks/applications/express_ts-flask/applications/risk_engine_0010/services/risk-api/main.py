import os
from flask import Flask

from risk_score import bp as risk_score_bp
from prune_digest import bp as prune_digest_bp
from load_screening import bp as load_screening_bp
from enrich_receipt import bp as enrich_receipt_bp
from fetch_report import bp as fetch_report_bp
from export_screening import bp as export_screening_bp
from merge_schedule import bp as merge_schedule_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(risk_score_bp)
    app.register_blueprint(prune_digest_bp)
    app.register_blueprint(load_screening_bp)
    app.register_blueprint(enrich_receipt_bp)
    app.register_blueprint(fetch_report_bp)
    app.register_blueprint(export_screening_bp)
    app.register_blueprint(merge_schedule_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
