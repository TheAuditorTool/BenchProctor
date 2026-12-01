import os
from flask import Flask

from cart_update import bp as cart_update_bp
from format_snapshot import bp as format_snapshot_bp
from prune_roster import bp as prune_roster_bp
from publish_receipt import bp as publish_receipt_bp
from build_threshold import bp as build_threshold_bp
from normalize_window import bp as normalize_window_bp
from publish_order import bp as publish_order_bp
from rotate_profile import bp as rotate_profile_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(cart_update_bp)
app.register_blueprint(format_snapshot_bp)
app.register_blueprint(prune_roster_bp)
app.register_blueprint(publish_receipt_bp)
app.register_blueprint(build_threshold_bp)
app.register_blueprint(normalize_window_bp)
app.register_blueprint(publish_order_bp)
app.register_blueprint(rotate_profile_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
