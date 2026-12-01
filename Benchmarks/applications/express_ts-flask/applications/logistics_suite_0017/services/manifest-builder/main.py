import os
from flask import Flask

from manifest_build import bp as manifest_build_bp
from publish_checkpoint import bp as publish_checkpoint_bp
from archive_report import bp as archive_report_bp
from merge_bundle import bp as merge_bundle_bp
from merge_receipt import bp as merge_receipt_bp
from verify_profile import bp as verify_profile_bp
from compact_label import bp as compact_label_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(manifest_build_bp)
app.register_blueprint(publish_checkpoint_bp)
app.register_blueprint(archive_report_bp)
app.register_blueprint(merge_bundle_bp)
app.register_blueprint(merge_receipt_bp)
app.register_blueprint(verify_profile_bp)
app.register_blueprint(compact_label_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
