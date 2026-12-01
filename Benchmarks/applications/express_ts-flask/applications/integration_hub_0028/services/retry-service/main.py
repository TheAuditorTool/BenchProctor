import os
from flask import Flask

from retry_queue import bp as retry_queue_bp
from compact_digest import bp as compact_digest_bp
from prune_receipt import bp as prune_receipt_bp
from build_record import bp as build_record_bp
from archive_report import bp as archive_report_bp
from resolve_batch import bp as resolve_batch_bp
from archive_window import bp as archive_window_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(retry_queue_bp)
app.register_blueprint(compact_digest_bp)
app.register_blueprint(prune_receipt_bp)
app.register_blueprint(build_record_bp)
app.register_blueprint(archive_report_bp)
app.register_blueprint(resolve_batch_bp)
app.register_blueprint(archive_window_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
