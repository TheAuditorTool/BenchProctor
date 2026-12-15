import os
from flask import Blueprint, Flask

from watermark_apply import bp as watermark_apply_bp
from rotate_stream import bp as rotate_stream_bp
from resolve_batch import bp as resolve_batch_bp
from build_asset import bp as build_asset_bp
from archive_rendition import bp as archive_rendition_bp
from archive_bundle import bp as archive_bundle_bp
from load_batch import bp as load_batch_bp
from summarize_threshold import bp as summarize_threshold_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(watermark_apply_bp)
api.register_blueprint(rotate_stream_bp)
api.register_blueprint(resolve_batch_bp)
api.register_blueprint(build_asset_bp)
api.register_blueprint(archive_rendition_bp)
api.register_blueprint(archive_bundle_bp)
api.register_blueprint(load_batch_bp)
api.register_blueprint(summarize_threshold_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
