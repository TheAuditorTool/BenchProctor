import os
from flask import Blueprint, Flask

from artifact_publish import bp as artifact_publish_bp
from enrich_checkpoint import bp as enrich_checkpoint_bp
from audit_bundle import bp as audit_bundle_bp
from verify_roster import bp as verify_roster_bp
from merge_canary import bp as merge_canary_bp
from summarize_config import bp as summarize_config_bp
from render_ledger import bp as render_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(artifact_publish_bp)
api.register_blueprint(enrich_checkpoint_bp)
api.register_blueprint(audit_bundle_bp)
api.register_blueprint(verify_roster_bp)
api.register_blueprint(merge_canary_bp)
api.register_blueprint(summarize_config_bp)
api.register_blueprint(render_ledger_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
