import os
from flask import Flask

from statement_build import bp as statement_build_bp
from format_summary import bp as format_summary_bp
from load_checkpoint import bp as load_checkpoint_bp
from annotate_summary import bp as annotate_summary_bp
from enrich_snapshot import bp as enrich_snapshot_bp
from audit_window import bp as audit_window_bp
from verify_statement import bp as verify_statement_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(statement_build_bp)
    app.register_blueprint(format_summary_bp)
    app.register_blueprint(load_checkpoint_bp)
    app.register_blueprint(annotate_summary_bp)
    app.register_blueprint(enrich_snapshot_bp)
    app.register_blueprint(audit_window_bp)
    app.register_blueprint(verify_statement_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
