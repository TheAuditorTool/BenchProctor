import os
from flask import Flask

from share_grant import bp as share_grant_bp
from verify_header import bp as verify_header_bp
from format_comment import bp as format_comment_bp
from annotate_manifest import bp as annotate_manifest_bp
from merge_digest import bp as merge_digest_bp
from verify_profile import bp as verify_profile_bp
from compact_header import bp as compact_header_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(share_grant_bp)
    app.register_blueprint(verify_header_bp)
    app.register_blueprint(format_comment_bp)
    app.register_blueprint(annotate_manifest_bp)
    app.register_blueprint(merge_digest_bp)
    app.register_blueprint(verify_profile_bp)
    app.register_blueprint(compact_header_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
