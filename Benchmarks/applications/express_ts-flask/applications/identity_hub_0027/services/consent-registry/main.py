import os
from flask import Flask

from consent_record import bp as consent_record_bp
from export_session import bp as export_session_bp
from reconcile_digest import bp as reconcile_digest_bp
from prune_window import bp as prune_window_bp
from merge_schedule import bp as merge_schedule_bp
from fetch_manifest import bp as fetch_manifest_bp
from summarize_session import bp as summarize_session_bp
from annotate_session import bp as annotate_session_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(consent_record_bp)
    app.register_blueprint(export_session_bp)
    app.register_blueprint(reconcile_digest_bp)
    app.register_blueprint(prune_window_bp)
    app.register_blueprint(merge_schedule_bp)
    app.register_blueprint(fetch_manifest_bp)
    app.register_blueprint(summarize_session_bp)
    app.register_blueprint(annotate_session_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
