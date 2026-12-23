import os
from flask import Flask

from delivery_dispatch import bp as delivery_dispatch_bp
from format_header import bp as format_header_bp
from archive_config import bp as archive_config_bp
from render_report import bp as render_report_bp
from prune_digest import bp as prune_digest_bp
from enrich_index import bp as enrich_index_bp
from audit_manifest import bp as audit_manifest_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(delivery_dispatch_bp)
    app.register_blueprint(format_header_bp)
    app.register_blueprint(archive_config_bp)
    app.register_blueprint(render_report_bp)
    app.register_blueprint(prune_digest_bp)
    app.register_blueprint(enrich_index_bp)
    app.register_blueprint(audit_manifest_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
