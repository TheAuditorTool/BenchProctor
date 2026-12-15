import os
from flask import Flask

from revision_save import bp as revision_save_bp
from audit_snapshot import bp as audit_snapshot_bp
from fetch_schedule import bp as fetch_schedule_bp
from render_manifest import bp as render_manifest_bp
from verify_snapshot import bp as verify_snapshot_bp
from validate_config import bp as validate_config_bp
from collect_manifest import bp as collect_manifest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (revision_save_bp, audit_snapshot_bp, fetch_schedule_bp, render_manifest_bp, verify_snapshot_bp, validate_config_bp, collect_manifest_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
