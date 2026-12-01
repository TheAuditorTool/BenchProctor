import os
from flask import Flask

from dunning_notice import bp as dunning_notice_bp
from format_bundle import bp as format_bundle_bp
from verify_ledger import bp as verify_ledger_bp
from prune_charge import bp as prune_charge_bp
from archive_digest import bp as archive_digest_bp
from compact_index import bp as compact_index_bp
from normalize_snapshot import bp as normalize_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(dunning_notice_bp)
app.register_blueprint(format_bundle_bp)
app.register_blueprint(verify_ledger_bp)
app.register_blueprint(prune_charge_bp)
app.register_blueprint(archive_digest_bp)
app.register_blueprint(compact_index_bp)
app.register_blueprint(normalize_snapshot_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
