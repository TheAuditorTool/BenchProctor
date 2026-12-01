import os
from flask import Flask

from artifact_publish import bp as artifact_publish_bp
from compact_manifest import bp as compact_manifest_bp
from rotate_policy import bp as rotate_policy_bp
from rotate_canary import bp as rotate_canary_bp
from fetch_threshold import bp as fetch_threshold_bp
from export_window import bp as export_window_bp
from merge_ledger import bp as merge_ledger_bp
from load_header import bp as load_header_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(artifact_publish_bp)
app.register_blueprint(compact_manifest_bp)
app.register_blueprint(rotate_policy_bp)
app.register_blueprint(rotate_canary_bp)
app.register_blueprint(fetch_threshold_bp)
app.register_blueprint(export_window_bp)
app.register_blueprint(merge_ledger_bp)
app.register_blueprint(load_header_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
