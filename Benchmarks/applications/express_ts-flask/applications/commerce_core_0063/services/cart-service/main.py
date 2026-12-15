import os
from flask import Flask

from cart_update import bp as cart_update_bp
from publish_header import bp as publish_header_bp
from summarize_promotion import bp as summarize_promotion_bp
from format_manifest import bp as format_manifest_bp
from verify_index import bp as verify_index_bp
from load_header import bp as load_header_bp
from normalize_window import bp as normalize_window_bp
from annotate_manifest import bp as annotate_manifest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(cart_update_bp)
app.register_blueprint(publish_header_bp)
app.register_blueprint(summarize_promotion_bp)
app.register_blueprint(format_manifest_bp)
app.register_blueprint(verify_index_bp)
app.register_blueprint(load_header_bp)
app.register_blueprint(normalize_window_bp)
app.register_blueprint(annotate_manifest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
