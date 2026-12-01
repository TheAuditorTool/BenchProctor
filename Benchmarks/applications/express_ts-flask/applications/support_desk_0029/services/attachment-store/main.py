import os
from flask import Flask

from attachment_store import bp as attachment_store_bp
from validate_ledger import bp as validate_ledger_bp
from format_escalation import bp as format_escalation_bp
from publish_escalation import bp as publish_escalation_bp
from validate_profile import bp as validate_profile_bp
from resolve_macro import bp as resolve_macro_bp
from audit_record import bp as audit_record_bp
from normalize_checkpoint import bp as normalize_checkpoint_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(attachment_store_bp)
app.register_blueprint(validate_ledger_bp)
app.register_blueprint(format_escalation_bp)
app.register_blueprint(publish_escalation_bp)
app.register_blueprint(validate_profile_bp)
app.register_blueprint(resolve_macro_bp)
app.register_blueprint(audit_record_bp)
app.register_blueprint(normalize_checkpoint_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
