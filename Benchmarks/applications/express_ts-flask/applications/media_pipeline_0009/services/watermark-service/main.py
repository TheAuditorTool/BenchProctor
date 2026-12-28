import os
from flask import Blueprint, Flask

from watermark_apply import bp as watermark_apply_bp
from compact_window import bp as compact_window_bp
from format_stream import bp as format_stream_bp
from resolve_header import bp as resolve_header_bp
from build_summary import bp as build_summary_bp
from render_rendition import bp as render_rendition_bp
from audit_threshold import bp as audit_threshold_bp
from build_rendition import bp as build_rendition_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(watermark_apply_bp)
api.register_blueprint(compact_window_bp)
api.register_blueprint(format_stream_bp)
api.register_blueprint(resolve_header_bp)
api.register_blueprint(build_summary_bp)
api.register_blueprint(render_rendition_bp)
api.register_blueprint(audit_threshold_bp)
api.register_blueprint(build_rendition_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
