import os
from flask import Flask

from digest_roll import bp as digest_roll_bp
from verify_ledger import bp as verify_ledger_bp
from fetch_policy import bp as fetch_policy_bp
from validate_delivery import bp as validate_delivery_bp
from load_manifest import bp as load_manifest_bp
from build_policy import bp as build_policy_bp
from prune_policy import bp as prune_policy_bp
from validate_summary import bp as validate_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(digest_roll_bp)
app.register_blueprint(verify_ledger_bp)
app.register_blueprint(fetch_policy_bp)
app.register_blueprint(validate_delivery_bp)
app.register_blueprint(load_manifest_bp)
app.register_blueprint(build_policy_bp)
app.register_blueprint(prune_policy_bp)
app.register_blueprint(validate_summary_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
