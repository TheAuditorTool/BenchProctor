import os
from flask import Flask

from audit_append import bp as audit_append_bp
from validate_digest import bp as validate_digest_bp
from reconcile_secret import bp as reconcile_secret_bp
from verify_receipt import bp as verify_receipt_bp
from summarize_snapshot import bp as summarize_snapshot_bp
from annotate_profile import bp as annotate_profile_bp
from annotate_quota import bp as annotate_quota_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (audit_append_bp, validate_digest_bp, reconcile_secret_bp, verify_receipt_bp, summarize_snapshot_bp, annotate_profile_bp, annotate_quota_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
