import os
from flask import Flask

from retry_queue import bp as retry_queue_bp
from resolve_header import bp as resolve_header_bp
from annotate_connector import bp as annotate_connector_bp
from annotate_report import bp as annotate_report_bp
from resolve_record import bp as resolve_record_bp
from compact_checkpoint import bp as compact_checkpoint_bp
from merge_ledger import bp as merge_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(retry_queue_bp)
app.register_blueprint(resolve_header_bp)
app.register_blueprint(annotate_connector_bp)
app.register_blueprint(annotate_report_bp)
app.register_blueprint(resolve_record_bp)
app.register_blueprint(compact_checkpoint_bp)
app.register_blueprint(merge_ledger_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
