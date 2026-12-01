import os
from flask import Flask

from cart_update import bp as cart_update_bp
from compact_bundle import bp as compact_bundle_bp
from enrich_cart import bp as enrich_cart_bp
from verify_checkpoint import bp as verify_checkpoint_bp
from annotate_record import bp as annotate_record_bp
from archive_config import bp as archive_config_bp
from collect_promotion import bp as collect_promotion_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(cart_update_bp)
app.register_blueprint(compact_bundle_bp)
app.register_blueprint(enrich_cart_bp)
app.register_blueprint(verify_checkpoint_bp)
app.register_blueprint(annotate_record_bp)
app.register_blueprint(archive_config_bp)
app.register_blueprint(collect_promotion_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
