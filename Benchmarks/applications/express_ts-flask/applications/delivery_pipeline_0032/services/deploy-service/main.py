import os
from flask import Flask

from deploy_run import bp as deploy_run_bp
from audit_config import bp as audit_config_bp
from reconcile_artifact import bp as reconcile_artifact_bp
from enrich_roster import bp as enrich_roster_bp
from publish_roster import bp as publish_roster_bp
from export_summary import bp as export_summary_bp
from validate_threshold import bp as validate_threshold_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (deploy_run_bp, audit_config_bp, reconcile_artifact_bp, enrich_roster_bp, publish_roster_bp, export_summary_bp, validate_threshold_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
