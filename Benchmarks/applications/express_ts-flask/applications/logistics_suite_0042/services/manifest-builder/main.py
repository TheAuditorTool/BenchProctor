import os
from flask import Blueprint, Flask

from manifest_build import bp as manifest_build_bp
from collect_checkpoint import bp as collect_checkpoint_bp
from prune_manifest import bp as prune_manifest_bp
from fetch_threshold import bp as fetch_threshold_bp
from publish_digest import bp as publish_digest_bp
from verify_label import bp as verify_label_bp
from compact_record import bp as compact_record_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(manifest_build_bp)
api.register_blueprint(collect_checkpoint_bp)
api.register_blueprint(prune_manifest_bp)
api.register_blueprint(fetch_threshold_bp)
api.register_blueprint(publish_digest_bp)
api.register_blueprint(verify_label_bp)
api.register_blueprint(compact_record_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
