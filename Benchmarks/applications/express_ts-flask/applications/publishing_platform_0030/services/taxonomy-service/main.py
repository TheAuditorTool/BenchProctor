import os
from flask import Blueprint, Flask

from taxonomy_tag import bp as taxonomy_tag_bp
from publish_syndication import bp as publish_syndication_bp
from resolve_bundle import bp as resolve_bundle_bp
from resolve_syndication import bp as resolve_syndication_bp
from publish_revision import bp as publish_revision_bp
from merge_revision import bp as merge_revision_bp
from format_digest import bp as format_digest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(taxonomy_tag_bp)
api.register_blueprint(publish_syndication_bp)
api.register_blueprint(resolve_bundle_bp)
api.register_blueprint(resolve_syndication_bp)
api.register_blueprint(publish_revision_bp)
api.register_blueprint(merge_revision_bp)
api.register_blueprint(format_digest_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
