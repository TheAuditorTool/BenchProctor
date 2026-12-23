import os
from flask import Flask

from carrier_dispatch import bp as carrier_dispatch_bp
from reconcile_ledger import bp as reconcile_ledger_bp
from rotate_record import bp as rotate_record_bp
from build_receipt import bp as build_receipt_bp
from export_carrier import bp as export_carrier_bp
from enrich_threshold import bp as enrich_threshold_bp
from reconcile_schedule import bp as reconcile_schedule_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (carrier_dispatch_bp, reconcile_ledger_bp, rotate_record_bp, build_receipt_bp, export_carrier_bp, enrich_threshold_bp, reconcile_schedule_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
