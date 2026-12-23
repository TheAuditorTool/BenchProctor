import os
from flask import Flask

from risk_score import bp as risk_score_bp
from prune_digest import bp as prune_digest_bp
from summarize_batch import bp as summarize_batch_bp
from normalize_ledger import bp as normalize_ledger_bp
from enrich_screening import bp as enrich_screening_bp
from normalize_batch import bp as normalize_batch_bp
from summarize_snapshot import bp as summarize_snapshot_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(risk_score_bp)
    app.register_blueprint(prune_digest_bp)
    app.register_blueprint(summarize_batch_bp)
    app.register_blueprint(normalize_ledger_bp)
    app.register_blueprint(enrich_screening_bp)
    app.register_blueprint(normalize_batch_bp)
    app.register_blueprint(summarize_snapshot_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
