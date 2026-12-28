import os
from flask import Blueprint, Flask

from warehouse_sync import bp as warehouse_sync_bp
from format_policy import bp as format_policy_bp
from render_profile import bp as render_profile_bp
from prune_ledger import bp as prune_ledger_bp
from merge_threshold import bp as merge_threshold_bp
from summarize_allocation import bp as summarize_allocation_bp
from render_header import bp as render_header_bp
from build_stock import bp as build_stock_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(warehouse_sync_bp)
api.register_blueprint(format_policy_bp)
api.register_blueprint(render_profile_bp)
api.register_blueprint(prune_ledger_bp)
api.register_blueprint(merge_threshold_bp)
api.register_blueprint(summarize_allocation_bp)
api.register_blueprint(render_header_bp)
api.register_blueprint(build_stock_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
