import os
from flask import Flask

from sla_check import bp as sla_check_bp
from enrich_roster import bp as enrich_roster_bp
from normalize_digest import bp as normalize_digest_bp
from format_escalation import bp as format_escalation_bp
from verify_roster import bp as verify_roster_bp
from validate_schedule import bp as validate_schedule_bp
from reconcile_macro import bp as reconcile_macro_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(sla_check_bp)
app.register_blueprint(enrich_roster_bp)
app.register_blueprint(normalize_digest_bp)
app.register_blueprint(format_escalation_bp)
app.register_blueprint(verify_roster_bp)
app.register_blueprint(validate_schedule_bp)
app.register_blueprint(reconcile_macro_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
