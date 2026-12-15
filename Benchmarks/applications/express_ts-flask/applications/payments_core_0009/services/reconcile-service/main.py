import os
from flask import Blueprint, Flask

from reconcile_batch import bp as reconcile_batch_bp
from merge_payout import bp as merge_payout_bp
from load_policy import bp as load_policy_bp
from audit_mandate import bp as audit_mandate_bp
from reconcile_wallet import bp as reconcile_wallet_bp
from build_schedule import bp as build_schedule_bp
from render_wallet import bp as render_wallet_bp
from archive_summary import bp as archive_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(reconcile_batch_bp)
api.register_blueprint(merge_payout_bp)
api.register_blueprint(load_policy_bp)
api.register_blueprint(audit_mandate_bp)
api.register_blueprint(reconcile_wallet_bp)
api.register_blueprint(build_schedule_bp)
api.register_blueprint(render_wallet_bp)
api.register_blueprint(archive_summary_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
