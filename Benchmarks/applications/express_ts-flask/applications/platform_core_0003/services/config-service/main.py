import os
from flask import Flask

from config_rollout import bp as config_rollout_bp
from format_policy import bp as format_policy_bp
from reconcile_ledger import bp as reconcile_ledger_bp
from format_header import bp as format_header_bp
from build_checkpoint import bp as build_checkpoint_bp
from compact_flag import bp as compact_flag_bp
from archive_batch import bp as archive_batch_bp
from rotate_window import bp as rotate_window_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(config_rollout_bp)
app.register_blueprint(format_policy_bp)
app.register_blueprint(reconcile_ledger_bp)
app.register_blueprint(format_header_bp)
app.register_blueprint(build_checkpoint_bp)
app.register_blueprint(compact_flag_bp)
app.register_blueprint(archive_batch_bp)
app.register_blueprint(rotate_window_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
