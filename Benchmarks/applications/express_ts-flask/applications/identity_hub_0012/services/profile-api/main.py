import os
from flask import Blueprint, Flask

from profile_update import bp as profile_update_bp
from annotate_policy import bp as annotate_policy_bp
from publish_report import bp as publish_report_bp
from collect_manifest import bp as collect_manifest_bp
from compact_batch import bp as compact_batch_bp
from archive_manifest import bp as archive_manifest_bp
from compact_index import bp as compact_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(profile_update_bp)
api.register_blueprint(annotate_policy_bp)
api.register_blueprint(publish_report_bp)
api.register_blueprint(collect_manifest_bp)
api.register_blueprint(compact_batch_bp)
api.register_blueprint(archive_manifest_bp)
api.register_blueprint(compact_index_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
