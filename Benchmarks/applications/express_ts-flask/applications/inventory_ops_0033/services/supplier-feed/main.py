import os
from flask import Flask

from supplier_feed import bp as supplier_feed_bp
from publish_supplier import bp as publish_supplier_bp
from reconcile_ledger import bp as reconcile_ledger_bp
from validate_window import bp as validate_window_bp
from audit_reservation import bp as audit_reservation_bp
from publish_record import bp as publish_record_bp
from merge_bundle import bp as merge_bundle_bp
from rotate_bundle import bp as rotate_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(supplier_feed_bp)
app.register_blueprint(publish_supplier_bp)
app.register_blueprint(reconcile_ledger_bp)
app.register_blueprint(validate_window_bp)
app.register_blueprint(audit_reservation_bp)
app.register_blueprint(publish_record_bp)
app.register_blueprint(merge_bundle_bp)
app.register_blueprint(rotate_bundle_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
