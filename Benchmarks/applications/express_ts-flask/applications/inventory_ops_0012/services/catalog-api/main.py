import os
from flask import Flask

from sku_lookup import bp as sku_lookup_bp
from validate_bundle import bp as validate_bundle_bp
from fetch_manifest import bp as fetch_manifest_bp
from enrich_batch import bp as enrich_batch_bp
from compact_summary import bp as compact_summary_bp
from export_schedule import bp as export_schedule_bp
from publish_schedule import bp as publish_schedule_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(sku_lookup_bp)
app.register_blueprint(validate_bundle_bp)
app.register_blueprint(fetch_manifest_bp)
app.register_blueprint(enrich_batch_bp)
app.register_blueprint(compact_summary_bp)
app.register_blueprint(export_schedule_bp)
app.register_blueprint(publish_schedule_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
