import os
from flask import Blueprint, Flask

from editorial_review import bp as editorial_review_bp
from format_taxonomy import bp as format_taxonomy_bp
from summarize_article import bp as summarize_article_bp
from load_checkpoint import bp as load_checkpoint_bp
from resolve_report import bp as resolve_report_bp
from resolve_revision import bp as resolve_revision_bp
from render_threshold import bp as render_threshold_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(editorial_review_bp)
api.register_blueprint(format_taxonomy_bp)
api.register_blueprint(summarize_article_bp)
api.register_blueprint(load_checkpoint_bp)
api.register_blueprint(resolve_report_bp)
api.register_blueprint(resolve_revision_bp)
api.register_blueprint(render_threshold_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
