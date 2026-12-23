import os
from flask import Blueprint, Flask

from connector_invoke import bp as connector_invoke_bp
from load_profile import bp as load_profile_bp
from resolve_mapping import bp as resolve_mapping_bp
from summarize_manifest import bp as summarize_manifest_bp
from render_checkpoint import bp as render_checkpoint_bp
from validate_policy import bp as validate_policy_bp
from build_schedule import bp as build_schedule_bp
from rotate_summary import bp as rotate_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(connector_invoke_bp)
api.register_blueprint(load_profile_bp)
api.register_blueprint(resolve_mapping_bp)
api.register_blueprint(summarize_manifest_bp)
api.register_blueprint(render_checkpoint_bp)
api.register_blueprint(validate_policy_bp)
api.register_blueprint(build_schedule_bp)
api.register_blueprint(rotate_summary_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
