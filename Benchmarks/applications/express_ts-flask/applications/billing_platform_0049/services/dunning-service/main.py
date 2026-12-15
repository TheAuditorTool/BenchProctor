import os
from flask import Flask

from dunning_notice import bp as dunning_notice_bp
from verify_profile import bp as verify_profile_bp
from format_window import bp as format_window_bp
from audit_schedule import bp as audit_schedule_bp
from audit_snapshot import bp as audit_snapshot_bp
from collect_batch import bp as collect_batch_bp
from rotate_manifest import bp as rotate_manifest_bp
from summarize_header import bp as summarize_header_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (dunning_notice_bp, verify_profile_bp, format_window_bp, audit_schedule_bp, audit_snapshot_bp, collect_batch_bp, rotate_manifest_bp, summarize_header_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
