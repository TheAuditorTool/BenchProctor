import os
from flask import Blueprint, Flask

from release_cut import bp as release_cut_bp
from audit_threshold import bp as audit_threshold_bp
from annotate_release import bp as annotate_release_bp
from format_ledger import bp as format_ledger_bp
from audit_checkpoint import bp as audit_checkpoint_bp
from resolve_bundle import bp as resolve_bundle_bp
from annotate_schedule import bp as annotate_schedule_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(release_cut_bp)
api.register_blueprint(audit_threshold_bp)
api.register_blueprint(annotate_release_bp)
api.register_blueprint(format_ledger_bp)
api.register_blueprint(audit_checkpoint_bp)
api.register_blueprint(resolve_bundle_bp)
api.register_blueprint(annotate_schedule_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
