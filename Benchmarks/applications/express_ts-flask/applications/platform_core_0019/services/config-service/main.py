import os
from flask import Flask

from config_rollout import bp as config_rollout_bp
from audit_receipt import bp as audit_receipt_bp
from reconcile_roster import bp as reconcile_roster_bp
from rotate_window import bp as rotate_window_bp
from normalize_ledger import bp as normalize_ledger_bp
from resolve_roster import bp as resolve_roster_bp
from prune_manifest import bp as prune_manifest_bp
from render_quota import bp as render_quota_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(config_rollout_bp)
app.register_blueprint(audit_receipt_bp)
app.register_blueprint(reconcile_roster_bp)
app.register_blueprint(rotate_window_bp)
app.register_blueprint(normalize_ledger_bp)
app.register_blueprint(resolve_roster_bp)
app.register_blueprint(prune_manifest_bp)
app.register_blueprint(render_quota_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
