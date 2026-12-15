import os
from flask import Flask

from publish_schedule import bp as publish_schedule_bp
from normalize_article import bp as normalize_article_bp
from compact_manifest import bp as compact_manifest_bp
from resolve_record import bp as resolve_record_bp
from normalize_threshold import bp as normalize_threshold_bp
from summarize_batch import bp as summarize_batch_bp
from format_index import bp as format_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(publish_schedule_bp)
app.register_blueprint(normalize_article_bp)
app.register_blueprint(compact_manifest_bp)
app.register_blueprint(resolve_record_bp)
app.register_blueprint(normalize_threshold_bp)
app.register_blueprint(summarize_batch_bp)
app.register_blueprint(format_index_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
