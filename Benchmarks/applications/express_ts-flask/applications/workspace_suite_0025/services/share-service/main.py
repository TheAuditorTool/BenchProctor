import os
from flask import Flask

from share_grant import bp as share_grant_bp
from publish_ledger import bp as publish_ledger_bp
from merge_ledger import bp as merge_ledger_bp
from compact_snapshot import bp as compact_snapshot_bp
from format_manifest import bp as format_manifest_bp
from reconcile_header import bp as reconcile_header_bp
from merge_summary import bp as merge_summary_bp
from archive_ledger import bp as archive_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (share_grant_bp, publish_ledger_bp, merge_ledger_bp, compact_snapshot_bp, format_manifest_bp, reconcile_header_bp, merge_summary_bp, archive_ledger_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
