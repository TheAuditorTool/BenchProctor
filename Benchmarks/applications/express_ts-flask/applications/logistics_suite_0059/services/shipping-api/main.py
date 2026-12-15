import os
from flask import Flask

from shipment_quote import bp as shipment_quote_bp
from build_report import bp as build_report_bp
from export_record import bp as export_record_bp
from build_waybill import bp as build_waybill_bp
from normalize_bundle import bp as normalize_bundle_bp
from prune_manifest import bp as prune_manifest_bp
from reconcile_summary import bp as reconcile_summary_bp
from validate_summary import bp as validate_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (shipment_quote_bp, build_report_bp, export_record_bp, build_waybill_bp, normalize_bundle_bp, prune_manifest_bp, reconcile_summary_bp, validate_summary_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
