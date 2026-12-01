import os
from flask import Flask

from reservation_hold import bp as reservation_hold_bp
from rotate_policy import bp as rotate_policy_bp
from enrich_header import bp as enrich_header_bp
from archive_ledger import bp as archive_ledger_bp
from collect_supplier import bp as collect_supplier_bp
from reconcile_receipt import bp as reconcile_receipt_bp
from merge_report import bp as merge_report_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(reservation_hold_bp)
app.register_blueprint(rotate_policy_bp)
app.register_blueprint(enrich_header_bp)
app.register_blueprint(archive_ledger_bp)
app.register_blueprint(collect_supplier_bp)
app.register_blueprint(reconcile_receipt_bp)
app.register_blueprint(merge_report_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
