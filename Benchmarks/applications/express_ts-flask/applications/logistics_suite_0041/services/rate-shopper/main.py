import os
from flask import Flask

from rate_shop import bp as rate_shop_bp
from build_index import bp as build_index_bp
from fetch_summary import bp as fetch_summary_bp
from rotate_label import bp as rotate_label_bp
from reconcile_batch import bp as reconcile_batch_bp
from validate_schedule import bp as validate_schedule_bp
from build_shipment import bp as build_shipment_bp
from audit_bundle import bp as audit_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(rate_shop_bp)
app.register_blueprint(build_index_bp)
app.register_blueprint(fetch_summary_bp)
app.register_blueprint(rotate_label_bp)
app.register_blueprint(reconcile_batch_bp)
app.register_blueprint(validate_schedule_bp)
app.register_blueprint(build_shipment_bp)
app.register_blueprint(audit_bundle_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
