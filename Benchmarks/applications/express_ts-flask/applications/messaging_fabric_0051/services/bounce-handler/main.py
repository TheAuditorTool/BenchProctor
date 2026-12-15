import os
from flask import Blueprint, Flask

from bounce_record import bp as bounce_record_bp
from prune_digest import bp as prune_digest_bp
from compact_summary import bp as compact_summary_bp
from normalize_threshold import bp as normalize_threshold_bp
from rotate_digest import bp as rotate_digest_bp
from build_delivery import bp as build_delivery_bp
from summarize_batch import bp as summarize_batch_bp
from fetch_index import bp as fetch_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(bounce_record_bp)
api.register_blueprint(prune_digest_bp)
api.register_blueprint(compact_summary_bp)
api.register_blueprint(normalize_threshold_bp)
api.register_blueprint(rotate_digest_bp)
api.register_blueprint(build_delivery_bp)
api.register_blueprint(summarize_batch_bp)
api.register_blueprint(fetch_index_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
