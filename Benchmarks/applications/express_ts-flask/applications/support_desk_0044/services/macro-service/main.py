import os
from flask import Flask

from macro_apply import bp as macro_apply_bp
from export_report import bp as export_report_bp
from export_receipt import bp as export_receipt_bp
from archive_threshold import bp as archive_threshold_bp
from enrich_escalation import bp as enrich_escalation_bp
from compact_digest import bp as compact_digest_bp
from resolve_checkpoint import bp as resolve_checkpoint_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(macro_apply_bp)
app.register_blueprint(export_report_bp)
app.register_blueprint(export_receipt_bp)
app.register_blueprint(archive_threshold_bp)
app.register_blueprint(enrich_escalation_bp)
app.register_blueprint(compact_digest_bp)
app.register_blueprint(resolve_checkpoint_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
