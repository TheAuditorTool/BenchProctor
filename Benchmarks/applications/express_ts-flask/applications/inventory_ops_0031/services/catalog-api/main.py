import os
from flask import Flask

from sku_lookup import bp as sku_lookup_bp
from prune_window import bp as prune_window_bp
from load_roster import bp as load_roster_bp
from summarize_ledger import bp as summarize_ledger_bp
from rotate_summary import bp as rotate_summary_bp
from publish_allocation import bp as publish_allocation_bp
from verify_digest import bp as verify_digest_bp
from normalize_summary import bp as normalize_summary_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(sku_lookup_bp)
    app.register_blueprint(prune_window_bp)
    app.register_blueprint(load_roster_bp)
    app.register_blueprint(summarize_ledger_bp)
    app.register_blueprint(rotate_summary_bp)
    app.register_blueprint(publish_allocation_bp)
    app.register_blueprint(verify_digest_bp)
    app.register_blueprint(normalize_summary_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
