import os
from flask import Flask

from tenant_provision import bp as tenant_provision_bp
from format_config import bp as format_config_bp
from fetch_snapshot import bp as fetch_snapshot_bp
from format_window import bp as format_window_bp
from summarize_index import bp as summarize_index_bp
from normalize_checkpoint import bp as normalize_checkpoint_bp
from reconcile_snapshot import bp as reconcile_snapshot_bp
from validate_digest import bp as validate_digest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(tenant_provision_bp)
app.register_blueprint(format_config_bp)
app.register_blueprint(fetch_snapshot_bp)
app.register_blueprint(format_window_bp)
app.register_blueprint(summarize_index_bp)
app.register_blueprint(normalize_checkpoint_bp)
app.register_blueprint(reconcile_snapshot_bp)
app.register_blueprint(validate_digest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
