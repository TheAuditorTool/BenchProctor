import os
from flask import Flask

from search_index import bp as search_index_bp
from prune_digest import bp as prune_digest_bp
from audit_roster import bp as audit_roster_bp
from reconcile_manifest import bp as reconcile_manifest_bp
from format_config import bp as format_config_bp
from fetch_ledger import bp as fetch_ledger_bp
from format_report import bp as format_report_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(search_index_bp)
app.register_blueprint(prune_digest_bp)
app.register_blueprint(audit_roster_bp)
app.register_blueprint(reconcile_manifest_bp)
app.register_blueprint(format_config_bp)
app.register_blueprint(fetch_ledger_bp)
app.register_blueprint(format_report_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
