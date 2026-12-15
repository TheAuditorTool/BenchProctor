import os
from flask import Flask

from config_rollout import bp as config_rollout_bp
from verify_schedule import bp as verify_schedule_bp
from compact_manifest import bp as compact_manifest_bp
from load_schedule import bp as load_schedule_bp
from collect_schedule import bp as collect_schedule_bp
from render_checkpoint import bp as render_checkpoint_bp
from validate_manifest import bp as validate_manifest_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(config_rollout_bp)
    app.register_blueprint(verify_schedule_bp)
    app.register_blueprint(compact_manifest_bp)
    app.register_blueprint(load_schedule_bp)
    app.register_blueprint(collect_schedule_bp)
    app.register_blueprint(render_checkpoint_bp)
    app.register_blueprint(validate_manifest_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
