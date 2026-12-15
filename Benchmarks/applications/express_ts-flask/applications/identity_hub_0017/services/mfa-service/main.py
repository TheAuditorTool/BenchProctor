import os
from flask import Flask

from mfa_verify import bp as mfa_verify_bp
from enrich_checkpoint import bp as enrich_checkpoint_bp
from load_digest import bp as load_digest_bp
from load_manifest import bp as load_manifest_bp
from build_schedule import bp as build_schedule_bp
from fetch_ledger import bp as fetch_ledger_bp
from normalize_receipt import bp as normalize_receipt_bp
from summarize_report import bp as summarize_report_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (mfa_verify_bp, enrich_checkpoint_bp, load_digest_bp, load_manifest_bp, build_schedule_bp, fetch_ledger_bp, normalize_receipt_bp, summarize_report_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
