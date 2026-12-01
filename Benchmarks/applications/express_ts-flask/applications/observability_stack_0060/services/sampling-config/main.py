import os
from flask import Flask

from sample_config import bp as sample_config_bp
from annotate_trace import bp as annotate_trace_bp
from fetch_receipt import bp as fetch_receipt_bp
from merge_record import bp as merge_record_bp
from verify_threshold import bp as verify_threshold_bp
from rotate_trace import bp as rotate_trace_bp
from audit_metric import bp as audit_metric_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(sample_config_bp)
app.register_blueprint(annotate_trace_bp)
app.register_blueprint(fetch_receipt_bp)
app.register_blueprint(merge_record_bp)
app.register_blueprint(verify_threshold_bp)
app.register_blueprint(rotate_trace_bp)
app.register_blueprint(audit_metric_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
