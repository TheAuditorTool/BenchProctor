import os
from flask import Flask

from asset_attach import bp as asset_attach_bp
from reconcile_header import bp as reconcile_header_bp
from merge_taxonomy import bp as merge_taxonomy_bp
from fetch_revision import bp as fetch_revision_bp
from render_threshold import bp as render_threshold_bp
from archive_window import bp as archive_window_bp
from compact_roster import bp as compact_roster_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(asset_attach_bp)
    app.register_blueprint(reconcile_header_bp)
    app.register_blueprint(merge_taxonomy_bp)
    app.register_blueprint(fetch_revision_bp)
    app.register_blueprint(render_threshold_bp)
    app.register_blueprint(archive_window_bp)
    app.register_blueprint(compact_roster_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
