import os
from flask import Blueprint, Flask

from screening_run import bp as screening_run_bp
from load_snapshot import bp as load_snapshot_bp
from archive_record import bp as archive_record_bp
from publish_threshold import bp as publish_threshold_bp
from export_manifest import bp as export_manifest_bp
from reconcile_screening import bp as reconcile_screening_bp
from audit_report import bp as audit_report_bp
from resolve_record import bp as resolve_record_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(screening_run_bp)
api.register_blueprint(load_snapshot_bp)
api.register_blueprint(archive_record_bp)
api.register_blueprint(publish_threshold_bp)
api.register_blueprint(export_manifest_bp)
api.register_blueprint(reconcile_screening_bp)
api.register_blueprint(audit_report_bp)
api.register_blueprint(resolve_record_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
