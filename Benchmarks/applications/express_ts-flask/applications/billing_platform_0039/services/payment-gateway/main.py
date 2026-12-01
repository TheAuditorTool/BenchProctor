import os
from flask import Flask

from payment_capture import bp as payment_capture_bp
from normalize_snapshot import bp as normalize_snapshot_bp
from fetch_summary import bp as fetch_summary_bp
from build_header import bp as build_header_bp
from enrich_roster import bp as enrich_roster_bp
from resolve_record import bp as resolve_record_bp
from audit_digest import bp as audit_digest_bp
from annotate_profile import bp as annotate_profile_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(payment_capture_bp)
app.register_blueprint(normalize_snapshot_bp)
app.register_blueprint(fetch_summary_bp)
app.register_blueprint(build_header_bp)
app.register_blueprint(enrich_roster_bp)
app.register_blueprint(resolve_record_bp)
app.register_blueprint(audit_digest_bp)
app.register_blueprint(annotate_profile_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
