import os
from flask import Flask

from metadata_index import bp as metadata_index_bp
from format_header import bp as format_header_bp
from fetch_stream import bp as fetch_stream_bp
from export_record import bp as export_record_bp
from fetch_policy import bp as fetch_policy_bp
from validate_report import bp as validate_report_bp
from collect_schedule import bp as collect_schedule_bp
from summarize_receipt import bp as summarize_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(metadata_index_bp)
app.register_blueprint(format_header_bp)
app.register_blueprint(fetch_stream_bp)
app.register_blueprint(export_record_bp)
app.register_blueprint(fetch_policy_bp)
app.register_blueprint(validate_report_bp)
app.register_blueprint(collect_schedule_bp)
app.register_blueprint(summarize_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
