import os
from flask import Blueprint, Flask

from environment_register import bp as environment_register_bp
from export_approval import bp as export_approval_bp
from render_approval import bp as render_approval_bp
from render_window import bp as render_window_bp
from verify_snapshot import bp as verify_snapshot_bp
from annotate_policy import bp as annotate_policy_bp
from normalize_window import bp as normalize_window_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(environment_register_bp)
api.register_blueprint(export_approval_bp)
api.register_blueprint(render_approval_bp)
api.register_blueprint(render_window_bp)
api.register_blueprint(verify_snapshot_bp)
api.register_blueprint(annotate_policy_bp)
api.register_blueprint(normalize_window_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
