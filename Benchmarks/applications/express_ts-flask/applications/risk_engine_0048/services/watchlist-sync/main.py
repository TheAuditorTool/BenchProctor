import os
from flask import Flask

from watchlist_sync import bp as watchlist_sync_bp
from annotate_bundle import bp as annotate_bundle_bp
from compact_ledger import bp as compact_ledger_bp
from rotate_record import bp as rotate_record_bp
from annotate_ledger import bp as annotate_ledger_bp
from normalize_batch import bp as normalize_batch_bp
from compact_bundle import bp as compact_bundle_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(watchlist_sync_bp)
    app.register_blueprint(annotate_bundle_bp)
    app.register_blueprint(compact_ledger_bp)
    app.register_blueprint(rotate_record_bp)
    app.register_blueprint(annotate_ledger_bp)
    app.register_blueprint(normalize_batch_bp)
    app.register_blueprint(compact_bundle_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
