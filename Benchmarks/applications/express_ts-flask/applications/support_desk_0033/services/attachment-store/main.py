import os
from flask import Blueprint, Flask

from attachment_store import bp as attachment_store_bp
from format_ledger import bp as format_ledger_bp
from merge_macro import bp as merge_macro_bp
from audit_roster import bp as audit_roster_bp
from normalize_config import bp as normalize_config_bp
from archive_receipt import bp as archive_receipt_bp
from summarize_ledger import bp as summarize_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(attachment_store_bp)
api.register_blueprint(format_ledger_bp)
api.register_blueprint(merge_macro_bp)
api.register_blueprint(audit_roster_bp)
api.register_blueprint(normalize_config_bp)
api.register_blueprint(archive_receipt_bp)
api.register_blueprint(summarize_ledger_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
