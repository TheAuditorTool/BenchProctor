import os
from flask import Flask

from checkout_session import bp as checkout_session_bp
from resolve_bundle import bp as resolve_bundle_bp
from format_fulfillment import bp as format_fulfillment_bp
from merge_cart import bp as merge_cart_bp
from validate_manifest import bp as validate_manifest_bp
from build_manifest import bp as build_manifest_bp
from collect_config import bp as collect_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(checkout_session_bp)
app.register_blueprint(resolve_bundle_bp)
app.register_blueprint(format_fulfillment_bp)
app.register_blueprint(merge_cart_bp)
app.register_blueprint(validate_manifest_bp)
app.register_blueprint(build_manifest_bp)
app.register_blueprint(collect_config_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
