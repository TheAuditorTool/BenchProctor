import os
from flask import Flask

from editorial_review import bp as editorial_review_bp
from render_taxonomy import bp as render_taxonomy_bp
from rotate_threshold import bp as rotate_threshold_bp
from resolve_article import bp as resolve_article_bp
from annotate_summary import bp as annotate_summary_bp
from export_summary import bp as export_summary_bp
from build_window import bp as build_window_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (editorial_review_bp, render_taxonomy_bp, rotate_threshold_bp, resolve_article_bp, annotate_summary_bp, export_summary_bp, build_window_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
