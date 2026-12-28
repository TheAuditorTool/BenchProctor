import os
from flask import Blueprint, Flask

from document_edit import bp as document_edit_bp
from verify_window import bp as verify_window_bp
from reconcile_ledger import bp as reconcile_ledger_bp
from prune_summary import bp as prune_summary_bp
from build_manifest import bp as build_manifest_bp
from collect_record import bp as collect_record_bp
from normalize_report import bp as normalize_report_bp
from normalize_ledger import bp as normalize_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(document_edit_bp)
api.register_blueprint(verify_window_bp)
api.register_blueprint(reconcile_ledger_bp)
api.register_blueprint(prune_summary_bp)
api.register_blueprint(build_manifest_bp)
api.register_blueprint(collect_record_bp)
api.register_blueprint(normalize_report_bp)
api.register_blueprint(normalize_ledger_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
