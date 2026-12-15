import os
from flask import Flask

from reservation_hold import bp as reservation_hold_bp
from reconcile_snapshot import bp as reconcile_snapshot_bp
from reconcile_window import bp as reconcile_window_bp
from export_report import bp as export_report_bp
from resolve_snapshot import bp as resolve_snapshot_bp
from load_header import bp as load_header_bp
from merge_report import bp as merge_report_bp
from render_policy import bp as render_policy_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(reservation_hold_bp)
app.register_blueprint(reconcile_snapshot_bp)
app.register_blueprint(reconcile_window_bp)
app.register_blueprint(export_report_bp)
app.register_blueprint(resolve_snapshot_bp)
app.register_blueprint(load_header_bp)
app.register_blueprint(merge_report_bp)
app.register_blueprint(render_policy_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
