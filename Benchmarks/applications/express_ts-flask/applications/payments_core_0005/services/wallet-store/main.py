import os
from flask import Flask

from wallet_credit import bp as wallet_credit_bp
from annotate_dispute import bp as annotate_dispute_bp
from normalize_roster import bp as normalize_roster_bp
from validate_summary import bp as validate_summary_bp
from normalize_wallet import bp as normalize_wallet_bp
from prune_ledger import bp as prune_ledger_bp
from merge_window import bp as merge_window_bp
from summarize_ledger import bp as summarize_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (wallet_credit_bp, annotate_dispute_bp, normalize_roster_bp, validate_summary_bp, normalize_wallet_bp, prune_ledger_bp, merge_window_bp, summarize_ledger_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
