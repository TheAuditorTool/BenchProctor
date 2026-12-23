import os
from flask import Flask

from mandate_register import bp as mandate_register_bp
from build_payout import bp as build_payout_bp
from build_wallet import bp as build_wallet_bp
from summarize_receipt import bp as summarize_receipt_bp
from prune_bundle import bp as prune_bundle_bp
from audit_schedule import bp as audit_schedule_bp
from enrich_summary import bp as enrich_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(mandate_register_bp)
app.register_blueprint(build_payout_bp)
app.register_blueprint(build_wallet_bp)
app.register_blueprint(summarize_receipt_bp)
app.register_blueprint(prune_bundle_bp)
app.register_blueprint(audit_schedule_bp)
app.register_blueprint(enrich_summary_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
