import os
from flask import Flask

from partner_register import bp as partner_register_bp
from rotate_snapshot import bp as rotate_snapshot_bp
from publish_snapshot import bp as publish_snapshot_bp
from load_digest import bp as load_digest_bp
from normalize_ledger import bp as normalize_ledger_bp
from publish_ledger import bp as publish_ledger_bp
from render_report import bp as render_report_bp
from format_config import bp as format_config_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(partner_register_bp)
    app.register_blueprint(rotate_snapshot_bp)
    app.register_blueprint(publish_snapshot_bp)
    app.register_blueprint(load_digest_bp)
    app.register_blueprint(normalize_ledger_bp)
    app.register_blueprint(publish_ledger_bp)
    app.register_blueprint(render_report_bp)
    app.register_blueprint(format_config_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
