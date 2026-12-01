import os
from flask import Flask

from attachment_store import bp as attachment_store_bp
from rotate_policy import bp as rotate_policy_bp
from compact_threshold import bp as compact_threshold_bp
from compact_index import bp as compact_index_bp
from build_report import bp as build_report_bp
from merge_manifest import bp as merge_manifest_bp
from reconcile_header import bp as reconcile_header_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(attachment_store_bp)
app.register_blueprint(rotate_policy_bp)
app.register_blueprint(compact_threshold_bp)
app.register_blueprint(compact_index_bp)
app.register_blueprint(build_report_bp)
app.register_blueprint(merge_manifest_bp)
app.register_blueprint(reconcile_header_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
