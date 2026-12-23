import os
from flask import Flask

from fx_convert import bp as fx_convert_bp
from rotate_batch import bp as rotate_batch_bp
from load_roster import bp as load_roster_bp
from audit_dispute import bp as audit_dispute_bp
from resolve_config import bp as resolve_config_bp
from annotate_checkpoint import bp as annotate_checkpoint_bp
from render_receipt import bp as render_receipt_bp
from reconcile_snapshot import bp as reconcile_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (fx_convert_bp, rotate_batch_bp, load_roster_bp, audit_dispute_bp, resolve_config_bp, annotate_checkpoint_bp, render_receipt_bp, reconcile_snapshot_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
