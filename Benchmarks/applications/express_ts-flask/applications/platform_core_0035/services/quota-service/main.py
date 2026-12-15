import os
from flask import Blueprint, Flask

from quota_enforce import bp as quota_enforce_bp
from build_schedule import bp as build_schedule_bp
from rotate_header import bp as rotate_header_bp
from render_ledger import bp as render_ledger_bp
from export_secret import bp as export_secret_bp
from enrich_tenant import bp as enrich_tenant_bp
from audit_batch import bp as audit_batch_bp
from reconcile_quota import bp as reconcile_quota_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(quota_enforce_bp)
api.register_blueprint(build_schedule_bp)
api.register_blueprint(rotate_header_bp)
api.register_blueprint(render_ledger_bp)
api.register_blueprint(export_secret_bp)
api.register_blueprint(enrich_tenant_bp)
api.register_blueprint(audit_batch_bp)
api.register_blueprint(reconcile_quota_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
