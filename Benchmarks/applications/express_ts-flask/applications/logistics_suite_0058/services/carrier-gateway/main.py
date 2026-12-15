import os
from flask import Flask

from carrier_dispatch import bp as carrier_dispatch_bp
from reconcile_snapshot import bp as reconcile_snapshot_bp
from format_snapshot import bp as format_snapshot_bp
from resolve_index import bp as resolve_index_bp
from rotate_receipt import bp as rotate_receipt_bp
from prune_manifest import bp as prune_manifest_bp
from verify_record import bp as verify_record_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (carrier_dispatch_bp, reconcile_snapshot_bp, format_snapshot_bp, resolve_index_bp, rotate_receipt_bp, prune_manifest_bp, verify_record_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
