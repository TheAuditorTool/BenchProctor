import os
from flask import Blueprint, Flask

from alert_route import bp as alert_route_bp
from merge_ledger import bp as merge_ledger_bp
from summarize_manifest import bp as summarize_manifest_bp
from annotate_receipt import bp as annotate_receipt_bp
from rotate_digest import bp as rotate_digest_bp
from annotate_alert import bp as annotate_alert_bp
from audit_trace import bp as audit_trace_bp
from normalize_config import bp as normalize_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(alert_route_bp)
api.register_blueprint(merge_ledger_bp)
api.register_blueprint(summarize_manifest_bp)
api.register_blueprint(annotate_receipt_bp)
api.register_blueprint(rotate_digest_bp)
api.register_blueprint(annotate_alert_bp)
api.register_blueprint(audit_trace_bp)
api.register_blueprint(normalize_config_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
