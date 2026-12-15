import os
from flask import Flask

from log_ship import bp as log_ship_bp
from publish_index import bp as publish_index_bp
from build_trace import bp as build_trace_bp
from merge_window import bp as merge_window_bp
from summarize_threshold import bp as summarize_threshold_bp
from compact_alert import bp as compact_alert_bp
from validate_header import bp as validate_header_bp
from merge_metric import bp as merge_metric_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(log_ship_bp)
app.register_blueprint(publish_index_bp)
app.register_blueprint(build_trace_bp)
app.register_blueprint(merge_window_bp)
app.register_blueprint(summarize_threshold_bp)
app.register_blueprint(compact_alert_bp)
app.register_blueprint(validate_header_bp)
app.register_blueprint(merge_metric_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
