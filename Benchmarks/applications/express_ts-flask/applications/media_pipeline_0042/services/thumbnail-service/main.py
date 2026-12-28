import os
from flask import Flask

from thumbnail_render import bp as thumbnail_render_bp
from export_receipt import bp as export_receipt_bp
from build_ledger import bp as build_ledger_bp
from archive_manifest import bp as archive_manifest_bp
from load_policy import bp as load_policy_bp
from build_header import bp as build_header_bp
from merge_snapshot import bp as merge_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (thumbnail_render_bp, export_receipt_bp, build_ledger_bp, archive_manifest_bp, load_policy_bp, build_header_bp, merge_snapshot_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
