import os
from flask import Flask

from payment_capture import bp as payment_capture_bp
from fetch_snapshot import bp as fetch_snapshot_bp
from audit_invoice import bp as audit_invoice_bp
from compact_bundle import bp as compact_bundle_bp
from merge_schedule import bp as merge_schedule_bp
from compact_invoice import bp as compact_invoice_bp
from collect_ledger import bp as collect_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(payment_capture_bp)
app.register_blueprint(fetch_snapshot_bp)
app.register_blueprint(audit_invoice_bp)
app.register_blueprint(compact_bundle_bp)
app.register_blueprint(merge_schedule_bp)
app.register_blueprint(compact_invoice_bp)
app.register_blueprint(collect_ledger_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
