import os
from flask import Flask

from decision_record import bp as decision_record_bp
from prune_digest import bp as prune_digest_bp
from export_case import bp as export_case_bp
from validate_decision import bp as validate_decision_bp
from fetch_schedule import bp as fetch_schedule_bp
from reconcile_snapshot import bp as reconcile_snapshot_bp
from audit_summary import bp as audit_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(decision_record_bp)
app.register_blueprint(prune_digest_bp)
app.register_blueprint(export_case_bp)
app.register_blueprint(validate_decision_bp)
app.register_blueprint(fetch_schedule_bp)
app.register_blueprint(reconcile_snapshot_bp)
app.register_blueprint(audit_summary_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
