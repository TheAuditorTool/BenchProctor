import os
from flask import Blueprint, Flask

from stream_manifest import bp as stream_manifest_bp
from audit_manifest import bp as audit_manifest_bp
from prune_checkpoint import bp as prune_checkpoint_bp
from export_bundle import bp as export_bundle_bp
from archive_report import bp as archive_report_bp
from publish_ledger import bp as publish_ledger_bp
from render_batch import bp as render_batch_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(stream_manifest_bp)
api.register_blueprint(audit_manifest_bp)
api.register_blueprint(prune_checkpoint_bp)
api.register_blueprint(export_bundle_bp)
api.register_blueprint(archive_report_bp)
api.register_blueprint(publish_ledger_bp)
api.register_blueprint(render_batch_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
