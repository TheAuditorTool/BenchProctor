import os
from flask import Blueprint, Flask

from deploy_run import bp as deploy_run_bp
from render_report import bp as render_report_bp
from audit_checkpoint import bp as audit_checkpoint_bp
from export_index import bp as export_index_bp
from enrich_approval import bp as enrich_approval_bp
from merge_digest import bp as merge_digest_bp
from annotate_profile import bp as annotate_profile_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(deploy_run_bp)
api.register_blueprint(render_report_bp)
api.register_blueprint(audit_checkpoint_bp)
api.register_blueprint(export_index_bp)
api.register_blueprint(enrich_approval_bp)
api.register_blueprint(merge_digest_bp)
api.register_blueprint(annotate_profile_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
