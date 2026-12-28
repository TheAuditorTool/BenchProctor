import os
from flask import Flask

from stream_manifest import bp as stream_manifest_bp
from merge_window import bp as merge_window_bp
from publish_summary import bp as publish_summary_bp
from merge_policy import bp as merge_policy_bp
from archive_batch import bp as archive_batch_bp
from export_report import bp as export_report_bp
from merge_rendition import bp as merge_rendition_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (stream_manifest_bp, merge_window_bp, publish_summary_bp, merge_policy_bp, archive_batch_bp, export_report_bp, merge_rendition_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
