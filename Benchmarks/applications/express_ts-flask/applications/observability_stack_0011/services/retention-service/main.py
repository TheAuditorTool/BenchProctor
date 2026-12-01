import os
from flask import Flask

from retention_sweep import bp as retention_sweep_bp
from collect_report import bp as collect_report_bp
from reconcile_config import bp as reconcile_config_bp
from build_schedule import bp as build_schedule_bp
from summarize_config import bp as summarize_config_bp
from build_receipt import bp as build_receipt_bp
from format_config import bp as format_config_bp
from validate_window import bp as validate_window_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(retention_sweep_bp)
app.register_blueprint(collect_report_bp)
app.register_blueprint(reconcile_config_bp)
app.register_blueprint(build_schedule_bp)
app.register_blueprint(summarize_config_bp)
app.register_blueprint(build_receipt_bp)
app.register_blueprint(format_config_bp)
app.register_blueprint(validate_window_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
