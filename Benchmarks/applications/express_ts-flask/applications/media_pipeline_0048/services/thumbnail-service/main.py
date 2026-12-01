import os
from flask import Flask

from thumbnail_render import bp as thumbnail_render_bp
from render_report import bp as render_report_bp
from normalize_summary import bp as normalize_summary_bp
from format_asset import bp as format_asset_bp
from reconcile_snapshot import bp as reconcile_snapshot_bp
from rotate_receipt import bp as rotate_receipt_bp
from export_summary import bp as export_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(thumbnail_render_bp)
app.register_blueprint(render_report_bp)
app.register_blueprint(normalize_summary_bp)
app.register_blueprint(format_asset_bp)
app.register_blueprint(reconcile_snapshot_bp)
app.register_blueprint(rotate_receipt_bp)
app.register_blueprint(export_summary_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
