import os
from flask import Flask

from asset_upload import bp as asset_upload_bp
from annotate_manifest import bp as annotate_manifest_bp
from render_digest import bp as render_digest_bp
from validate_record import bp as validate_record_bp
from fetch_digest import bp as fetch_digest_bp
from merge_header import bp as merge_header_bp
from rotate_rendition import bp as rotate_rendition_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(asset_upload_bp)
app.register_blueprint(annotate_manifest_bp)
app.register_blueprint(render_digest_bp)
app.register_blueprint(validate_record_bp)
app.register_blueprint(fetch_digest_bp)
app.register_blueprint(merge_header_bp)
app.register_blueprint(rotate_rendition_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
