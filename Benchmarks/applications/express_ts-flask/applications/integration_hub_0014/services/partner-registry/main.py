import os
from flask import Flask

from partner_register import bp as partner_register_bp
from build_snapshot import bp as build_snapshot_bp
from load_manifest import bp as load_manifest_bp
from summarize_webhook import bp as summarize_webhook_bp
from normalize_policy import bp as normalize_policy_bp
from summarize_checkpoint import bp as summarize_checkpoint_bp
from compact_checkpoint import bp as compact_checkpoint_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(partner_register_bp)
app.register_blueprint(build_snapshot_bp)
app.register_blueprint(load_manifest_bp)
app.register_blueprint(summarize_webhook_bp)
app.register_blueprint(normalize_policy_bp)
app.register_blueprint(summarize_checkpoint_bp)
app.register_blueprint(compact_checkpoint_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
