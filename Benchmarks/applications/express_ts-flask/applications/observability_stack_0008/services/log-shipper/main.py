import os
from flask import Flask

from log_ship import bp as log_ship_bp
from export_report import bp as export_report_bp
from resolve_trace import bp as resolve_trace_bp
from compact_index import bp as compact_index_bp
from archive_header import bp as archive_header_bp
from summarize_sample import bp as summarize_sample_bp
from annotate_schedule import bp as annotate_schedule_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (log_ship_bp, export_report_bp, resolve_trace_bp, compact_index_bp, archive_header_bp, summarize_sample_bp, annotate_schedule_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
