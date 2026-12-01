import os
from flask import Flask

from release_cut import bp as release_cut_bp
from render_schedule import bp as render_schedule_bp
from resolve_checkpoint import bp as resolve_checkpoint_bp
from verify_canary import bp as verify_canary_bp
from fetch_manifest import bp as fetch_manifest_bp
from build_canary import bp as build_canary_bp
from annotate_policy import bp as annotate_policy_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(release_cut_bp)
app.register_blueprint(render_schedule_bp)
app.register_blueprint(resolve_checkpoint_bp)
app.register_blueprint(verify_canary_bp)
app.register_blueprint(fetch_manifest_bp)
app.register_blueprint(build_canary_bp)
app.register_blueprint(annotate_policy_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
