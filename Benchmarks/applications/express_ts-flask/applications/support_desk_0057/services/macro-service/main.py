import os
from flask import Flask

from macro_apply import bp as macro_apply_bp
from reconcile_record import bp as reconcile_record_bp
from rotate_schedule import bp as rotate_schedule_bp
from build_header import bp as build_header_bp
from publish_batch import bp as publish_batch_bp
from normalize_ledger import bp as normalize_ledger_bp
from rotate_macro import bp as rotate_macro_bp
from export_snapshot import bp as export_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(macro_apply_bp)
app.register_blueprint(reconcile_record_bp)
app.register_blueprint(rotate_schedule_bp)
app.register_blueprint(build_header_bp)
app.register_blueprint(publish_batch_bp)
app.register_blueprint(normalize_ledger_bp)
app.register_blueprint(rotate_macro_bp)
app.register_blueprint(export_snapshot_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
