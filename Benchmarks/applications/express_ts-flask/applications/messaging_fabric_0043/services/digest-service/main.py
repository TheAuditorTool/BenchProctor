import os
from flask import Flask

from digest_roll import bp as digest_roll_bp
from resolve_message import bp as resolve_message_bp
from format_channel import bp as format_channel_bp
from resolve_record import bp as resolve_record_bp
from compact_profile import bp as compact_profile_bp
from enrich_manifest import bp as enrich_manifest_bp
from reconcile_ledger import bp as reconcile_ledger_bp
from audit_digest import bp as audit_digest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(digest_roll_bp)
app.register_blueprint(resolve_message_bp)
app.register_blueprint(format_channel_bp)
app.register_blueprint(resolve_record_bp)
app.register_blueprint(compact_profile_bp)
app.register_blueprint(enrich_manifest_bp)
app.register_blueprint(reconcile_ledger_bp)
app.register_blueprint(audit_digest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
