import os
from flask import Flask

from capture_settle import bp as capture_settle_bp
from validate_checkpoint import bp as validate_checkpoint_bp
from normalize_header import bp as normalize_header_bp
from fetch_checkpoint import bp as fetch_checkpoint_bp
from load_ledger import bp as load_ledger_bp
from reconcile_receipt import bp as reconcile_receipt_bp
from prune_threshold import bp as prune_threshold_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(capture_settle_bp)
app.register_blueprint(validate_checkpoint_bp)
app.register_blueprint(normalize_header_bp)
app.register_blueprint(fetch_checkpoint_bp)
app.register_blueprint(load_ledger_bp)
app.register_blueprint(reconcile_receipt_bp)
app.register_blueprint(prune_threshold_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
