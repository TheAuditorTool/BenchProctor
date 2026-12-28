import os
from flask import Flask

from directory_sync import bp as directory_sync_bp
from fetch_summary import bp as fetch_summary_bp
from build_checkpoint import bp as build_checkpoint_bp
from resolve_threshold import bp as resolve_threshold_bp
from verify_device import bp as verify_device_bp
from collect_ledger import bp as collect_ledger_bp
from build_report import bp as build_report_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(directory_sync_bp)
app.register_blueprint(fetch_summary_bp)
app.register_blueprint(build_checkpoint_bp)
app.register_blueprint(resolve_threshold_bp)
app.register_blueprint(verify_device_bp)
app.register_blueprint(collect_ledger_bp)
app.register_blueprint(build_report_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
