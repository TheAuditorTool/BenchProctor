import os
from flask import Flask

from template_apply import bp as template_apply_bp
from prune_receipt import bp as prune_receipt_bp
from merge_policy import bp as merge_policy_bp
from fetch_threshold import bp as fetch_threshold_bp
from format_digest import bp as format_digest_bp
from normalize_ledger import bp as normalize_ledger_bp
from archive_ledger import bp as archive_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(template_apply_bp)
app.register_blueprint(prune_receipt_bp)
app.register_blueprint(merge_policy_bp)
app.register_blueprint(fetch_threshold_bp)
app.register_blueprint(format_digest_bp)
app.register_blueprint(normalize_ledger_bp)
app.register_blueprint(archive_ledger_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
