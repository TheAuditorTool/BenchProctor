import os
from flask import Flask

from metadata_index import bp as metadata_index_bp
from resolve_asset import bp as resolve_asset_bp
from fetch_threshold import bp as fetch_threshold_bp
from rotate_receipt import bp as rotate_receipt_bp
from annotate_config import bp as annotate_config_bp
from render_roster import bp as render_roster_bp
from summarize_manifest import bp as summarize_manifest_bp
from publish_manifest import bp as publish_manifest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(metadata_index_bp)
app.register_blueprint(resolve_asset_bp)
app.register_blueprint(fetch_threshold_bp)
app.register_blueprint(rotate_receipt_bp)
app.register_blueprint(annotate_config_bp)
app.register_blueprint(render_roster_bp)
app.register_blueprint(summarize_manifest_bp)
app.register_blueprint(publish_manifest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
