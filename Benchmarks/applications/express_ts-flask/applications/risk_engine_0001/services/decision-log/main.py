import os
from flask import Flask

from decision_record import bp as decision_record_bp
from archive_record import bp as archive_record_bp
from collect_decision import bp as collect_decision_bp
from export_snapshot import bp as export_snapshot_bp
from annotate_receipt import bp as annotate_receipt_bp
from resolve_index import bp as resolve_index_bp
from load_window import bp as load_window_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(decision_record_bp)
app.register_blueprint(archive_record_bp)
app.register_blueprint(collect_decision_bp)
app.register_blueprint(export_snapshot_bp)
app.register_blueprint(annotate_receipt_bp)
app.register_blueprint(resolve_index_bp)
app.register_blueprint(load_window_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
