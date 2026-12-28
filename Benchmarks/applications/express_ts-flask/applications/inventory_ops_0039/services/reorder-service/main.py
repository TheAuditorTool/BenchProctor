import os
from flask import Flask

from reorder_plan import bp as reorder_plan_bp
from prune_policy import bp as prune_policy_bp
from archive_checkpoint import bp as archive_checkpoint_bp
from compact_profile import bp as compact_profile_bp
from build_supplier import bp as build_supplier_bp
from collect_config import bp as collect_config_bp
from reconcile_checkpoint import bp as reconcile_checkpoint_bp
from archive_report import bp as archive_report_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (reorder_plan_bp, prune_policy_bp, archive_checkpoint_bp, compact_profile_bp, build_supplier_bp, collect_config_bp, reconcile_checkpoint_bp, archive_report_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
