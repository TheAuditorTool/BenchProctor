import os
from flask import Flask

from settlement_batch import bp as settlement_batch_bp
from fetch_bundle import bp as fetch_bundle_bp
from resolve_statement import bp as resolve_statement_bp
from merge_bundle import bp as merge_bundle_bp
from export_batch import bp as export_batch_bp
from annotate_manifest import bp as annotate_manifest_bp
from publish_manifest import bp as publish_manifest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(settlement_batch_bp)
app.register_blueprint(fetch_bundle_bp)
app.register_blueprint(resolve_statement_bp)
app.register_blueprint(merge_bundle_bp)
app.register_blueprint(export_batch_bp)
app.register_blueprint(annotate_manifest_bp)
app.register_blueprint(publish_manifest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
