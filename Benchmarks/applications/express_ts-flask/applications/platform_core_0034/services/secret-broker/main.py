import os
from flask import Flask

from secret_fetch import bp as secret_fetch_bp
from export_roster import bp as export_roster_bp
from audit_batch import bp as audit_batch_bp
from format_report import bp as format_report_bp
from verify_manifest import bp as verify_manifest_bp
from validate_report import bp as validate_report_bp
from render_roster import bp as render_roster_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(secret_fetch_bp)
app.register_blueprint(export_roster_bp)
app.register_blueprint(audit_batch_bp)
app.register_blueprint(format_report_bp)
app.register_blueprint(verify_manifest_bp)
app.register_blueprint(validate_report_bp)
app.register_blueprint(render_roster_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
