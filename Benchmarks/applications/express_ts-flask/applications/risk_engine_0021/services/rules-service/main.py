import os
from flask import Flask

from rule_evaluate import bp as rule_evaluate_bp
from audit_decision import bp as audit_decision_bp
from verify_report import bp as verify_report_bp
from summarize_manifest import bp as summarize_manifest_bp
from export_profile import bp as export_profile_bp
from resolve_receipt import bp as resolve_receipt_bp
from enrich_policy import bp as enrich_policy_bp
from rotate_snapshot import bp as rotate_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(rule_evaluate_bp)
app.register_blueprint(audit_decision_bp)
app.register_blueprint(verify_report_bp)
app.register_blueprint(summarize_manifest_bp)
app.register_blueprint(export_profile_bp)
app.register_blueprint(resolve_receipt_bp)
app.register_blueprint(enrich_policy_bp)
app.register_blueprint(rotate_snapshot_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
