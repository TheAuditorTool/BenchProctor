import os
from flask import Flask

from payout_schedule import bp as payout_schedule_bp
from format_header import bp as format_header_bp
from archive_bundle import bp as archive_bundle_bp
from annotate_index import bp as annotate_index_bp
from archive_report import bp as archive_report_bp
from enrich_window import bp as enrich_window_bp
from annotate_profile import bp as annotate_profile_bp
from annotate_snapshot import bp as annotate_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(payout_schedule_bp)
app.register_blueprint(format_header_bp)
app.register_blueprint(archive_bundle_bp)
app.register_blueprint(annotate_index_bp)
app.register_blueprint(archive_report_bp)
app.register_blueprint(enrich_window_bp)
app.register_blueprint(annotate_profile_bp)
app.register_blueprint(annotate_snapshot_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
