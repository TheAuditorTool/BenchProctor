import os
from flask import Flask

from watermark_apply import bp as watermark_apply_bp
from fetch_rendition import bp as fetch_rendition_bp
from build_window import bp as build_window_bp
from prune_receipt import bp as prune_receipt_bp
from publish_profile import bp as publish_profile_bp
from publish_caption import bp as publish_caption_bp
from summarize_profile import bp as summarize_profile_bp
from export_digest import bp as export_digest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(watermark_apply_bp)
app.register_blueprint(fetch_rendition_bp)
app.register_blueprint(build_window_bp)
app.register_blueprint(prune_receipt_bp)
app.register_blueprint(publish_profile_bp)
app.register_blueprint(publish_caption_bp)
app.register_blueprint(summarize_profile_bp)
app.register_blueprint(export_digest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
