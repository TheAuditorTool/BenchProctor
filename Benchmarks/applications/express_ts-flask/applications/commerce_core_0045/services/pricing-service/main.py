import os
from flask import Flask

from price_quote import bp as price_quote_bp
from build_promotion import bp as build_promotion_bp
from render_config import bp as render_config_bp
from audit_bundle import bp as audit_bundle_bp
from resolve_ledger import bp as resolve_ledger_bp
from compact_policy import bp as compact_policy_bp
from normalize_config import bp as normalize_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (price_quote_bp, build_promotion_bp, render_config_bp, audit_bundle_bp, resolve_ledger_bp, compact_policy_bp, normalize_config_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
