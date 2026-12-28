import os
from flask import Flask

from device_enroll import bp as device_enroll_bp
from audit_batch import bp as audit_batch_bp
from format_report import bp as format_report_bp
from reconcile_consent import bp as reconcile_consent_bp
from resolve_summary import bp as resolve_summary_bp
from load_roster import bp as load_roster_bp
from publish_receipt import bp as publish_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(device_enroll_bp)
app.register_blueprint(audit_batch_bp)
app.register_blueprint(format_report_bp)
app.register_blueprint(reconcile_consent_bp)
app.register_blueprint(resolve_summary_bp)
app.register_blueprint(load_roster_bp)
app.register_blueprint(publish_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
