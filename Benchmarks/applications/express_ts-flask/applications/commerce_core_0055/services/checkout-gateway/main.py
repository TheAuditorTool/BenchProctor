import os
from flask import Flask

from checkout_session import bp as checkout_session_bp
from reconcile_bundle import bp as reconcile_bundle_bp
from build_ledger import bp as build_ledger_bp
from export_cart import bp as export_cart_bp
from resolve_threshold import bp as resolve_threshold_bp
from summarize_promotion import bp as summarize_promotion_bp
from load_index import bp as load_index_bp
from rotate_digest import bp as rotate_digest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(checkout_session_bp)
app.register_blueprint(reconcile_bundle_bp)
app.register_blueprint(build_ledger_bp)
app.register_blueprint(export_cart_bp)
app.register_blueprint(resolve_threshold_bp)
app.register_blueprint(summarize_promotion_bp)
app.register_blueprint(load_index_bp)
app.register_blueprint(rotate_digest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
