import os
from flask import Flask

from cycle_count import bp as cycle_count_bp
from archive_report import bp as archive_report_bp
from resolve_summary import bp as resolve_summary_bp
from format_window import bp as format_window_bp
from audit_checkpoint import bp as audit_checkpoint_bp
from enrich_allocation import bp as enrich_allocation_bp
from render_snapshot import bp as render_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(cycle_count_bp)
app.register_blueprint(archive_report_bp)
app.register_blueprint(resolve_summary_bp)
app.register_blueprint(format_window_bp)
app.register_blueprint(audit_checkpoint_bp)
app.register_blueprint(enrich_allocation_bp)
app.register_blueprint(render_snapshot_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
