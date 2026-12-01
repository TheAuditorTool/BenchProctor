import os
from flask import Flask

from fx_convert import bp as fx_convert_bp
from normalize_record import bp as normalize_record_bp
from archive_threshold import bp as archive_threshold_bp
from normalize_header import bp as normalize_header_bp
from format_digest import bp as format_digest_bp
from archive_snapshot import bp as archive_snapshot_bp
from build_report import bp as build_report_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(fx_convert_bp)
app.register_blueprint(normalize_record_bp)
app.register_blueprint(archive_threshold_bp)
app.register_blueprint(normalize_header_bp)
app.register_blueprint(format_digest_bp)
app.register_blueprint(archive_snapshot_bp)
app.register_blueprint(build_report_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
