import os
from flask import Blueprint, Flask

from manifest_build import bp as manifest_build_bp
from collect_batch import bp as collect_batch_bp
from collect_schedule import bp as collect_schedule_bp
from summarize_profile import bp as summarize_profile_bp
from archive_checkpoint import bp as archive_checkpoint_bp
from archive_manifest import bp as archive_manifest_bp
from prune_schedule import bp as prune_schedule_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(manifest_build_bp)
api.register_blueprint(collect_batch_bp)
api.register_blueprint(collect_schedule_bp)
api.register_blueprint(summarize_profile_bp)
api.register_blueprint(archive_checkpoint_bp)
api.register_blueprint(archive_manifest_bp)
api.register_blueprint(prune_schedule_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
