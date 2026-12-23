import os
from flask import Flask

from environment_register import bp as environment_register_bp
from resolve_snapshot import bp as resolve_snapshot_bp
from export_roster import bp as export_roster_bp
from verify_digest import bp as verify_digest_bp
from render_digest import bp as render_digest_bp
from summarize_release import bp as summarize_release_bp
from summarize_approval import bp as summarize_approval_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (environment_register_bp, resolve_snapshot_bp, export_roster_bp, verify_digest_bp, render_digest_bp, summarize_release_bp, summarize_approval_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
