import os
from flask import Flask

from watermark_apply import bp as watermark_apply_bp
from resolve_bundle import bp as resolve_bundle_bp
from summarize_threshold import bp as summarize_threshold_bp
from summarize_checkpoint import bp as summarize_checkpoint_bp
from rotate_bundle import bp as rotate_bundle_bp
from summarize_summary import bp as summarize_summary_bp
from compact_roster import bp as compact_roster_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(watermark_apply_bp)
app.register_blueprint(resolve_bundle_bp)
app.register_blueprint(summarize_threshold_bp)
app.register_blueprint(summarize_checkpoint_bp)
app.register_blueprint(rotate_bundle_bp)
app.register_blueprint(summarize_summary_bp)
app.register_blueprint(compact_roster_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
