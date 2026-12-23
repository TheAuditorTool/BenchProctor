import os
from flask import Blueprint, Flask

from caption_extract import bp as caption_extract_bp
from prune_profile import bp as prune_profile_bp
from reconcile_profile import bp as reconcile_profile_bp
from rotate_schedule import bp as rotate_schedule_bp
from resolve_digest import bp as resolve_digest_bp
from annotate_batch import bp as annotate_batch_bp
from summarize_snapshot import bp as summarize_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(caption_extract_bp)
api.register_blueprint(prune_profile_bp)
api.register_blueprint(reconcile_profile_bp)
api.register_blueprint(rotate_schedule_bp)
api.register_blueprint(resolve_digest_bp)
api.register_blueprint(annotate_batch_bp)
api.register_blueprint(summarize_snapshot_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
