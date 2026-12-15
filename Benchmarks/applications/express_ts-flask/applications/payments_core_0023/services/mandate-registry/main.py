import os
from flask import Flask

from mandate_register import bp as mandate_register_bp
from build_digest import bp as build_digest_bp
from reconcile_bundle import bp as reconcile_bundle_bp
from render_config import bp as render_config_bp
from reconcile_header import bp as reconcile_header_bp
from load_roster import bp as load_roster_bp
from annotate_digest import bp as annotate_digest_bp
from audit_manifest import bp as audit_manifest_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(mandate_register_bp)
    app.register_blueprint(build_digest_bp)
    app.register_blueprint(reconcile_bundle_bp)
    app.register_blueprint(render_config_bp)
    app.register_blueprint(reconcile_header_bp)
    app.register_blueprint(load_roster_bp)
    app.register_blueprint(annotate_digest_bp)
    app.register_blueprint(audit_manifest_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
