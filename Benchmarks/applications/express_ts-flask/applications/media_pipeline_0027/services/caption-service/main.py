import os
from flask import Blueprint, Flask

from caption_extract import bp as caption_extract_bp
from normalize_checkpoint import bp as normalize_checkpoint_bp
from annotate_profile import bp as annotate_profile_bp
from compact_summary import bp as compact_summary_bp
from compact_snapshot import bp as compact_snapshot_bp
from compact_policy import bp as compact_policy_bp
from annotate_receipt import bp as annotate_receipt_bp
from merge_summary import bp as merge_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(caption_extract_bp)
api.register_blueprint(normalize_checkpoint_bp)
api.register_blueprint(annotate_profile_bp)
api.register_blueprint(compact_summary_bp)
api.register_blueprint(compact_snapshot_bp)
api.register_blueprint(compact_policy_bp)
api.register_blueprint(annotate_receipt_bp)
api.register_blueprint(merge_summary_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
