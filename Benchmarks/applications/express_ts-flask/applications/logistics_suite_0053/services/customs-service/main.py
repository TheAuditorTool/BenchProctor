import os
from flask import Flask

from customs_declare import bp as customs_declare_bp
from compact_carrier import bp as compact_carrier_bp
from rotate_bundle import bp as rotate_bundle_bp
from format_manifest import bp as format_manifest_bp
from archive_bundle import bp as archive_bundle_bp
from summarize_header import bp as summarize_header_bp
from reconcile_schedule import bp as reconcile_schedule_bp
from audit_config import bp as audit_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (customs_declare_bp, compact_carrier_bp, rotate_bundle_bp, format_manifest_bp, archive_bundle_bp, summarize_header_bp, reconcile_schedule_bp, audit_config_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
