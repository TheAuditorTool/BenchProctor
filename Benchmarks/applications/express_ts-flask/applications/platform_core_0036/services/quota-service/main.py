import os
from flask import Flask

from quota_enforce import bp as quota_enforce_bp
from reconcile_checkpoint import bp as reconcile_checkpoint_bp
from resolve_checkpoint import bp as resolve_checkpoint_bp
from validate_profile import bp as validate_profile_bp
from enrich_header import bp as enrich_header_bp
from compact_manifest import bp as compact_manifest_bp
from normalize_receipt import bp as normalize_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(quota_enforce_bp)
app.register_blueprint(reconcile_checkpoint_bp)
app.register_blueprint(resolve_checkpoint_bp)
app.register_blueprint(validate_profile_bp)
app.register_blueprint(enrich_header_bp)
app.register_blueprint(compact_manifest_bp)
app.register_blueprint(normalize_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
