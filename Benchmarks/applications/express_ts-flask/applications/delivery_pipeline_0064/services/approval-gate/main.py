import os
from flask import Flask

from approval_request import bp as approval_request_bp
from reconcile_roster import bp as reconcile_roster_bp
from summarize_checkpoint import bp as summarize_checkpoint_bp
from build_ledger import bp as build_ledger_bp
from collect_batch import bp as collect_batch_bp
from load_artifact import bp as load_artifact_bp
from prune_window import bp as prune_window_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(approval_request_bp)
    app.register_blueprint(reconcile_roster_bp)
    app.register_blueprint(summarize_checkpoint_bp)
    app.register_blueprint(build_ledger_bp)
    app.register_blueprint(collect_batch_bp)
    app.register_blueprint(load_artifact_bp)
    app.register_blueprint(prune_window_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
