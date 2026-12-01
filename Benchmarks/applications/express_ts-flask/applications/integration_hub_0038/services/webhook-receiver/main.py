import os
from flask import Flask

from webhook_accept import bp as webhook_accept_bp
from normalize_webhook import bp as normalize_webhook_bp
from audit_roster import bp as audit_roster_bp
from reconcile_profile import bp as reconcile_profile_bp
from format_manifest import bp as format_manifest_bp
from summarize_header import bp as summarize_header_bp
from summarize_policy import bp as summarize_policy_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(webhook_accept_bp)
app.register_blueprint(normalize_webhook_bp)
app.register_blueprint(audit_roster_bp)
app.register_blueprint(reconcile_profile_bp)
app.register_blueprint(format_manifest_bp)
app.register_blueprint(summarize_header_bp)
app.register_blueprint(summarize_policy_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
