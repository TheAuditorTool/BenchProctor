import os
from flask import Blueprint, Flask

from screening_run import bp as screening_run_bp
from resolve_manifest import bp as resolve_manifest_bp
from compact_receipt import bp as compact_receipt_bp
from compact_summary import bp as compact_summary_bp
from prune_roster import bp as prune_roster_bp
from rotate_screening import bp as rotate_screening_bp
from fetch_roster import bp as fetch_roster_bp
from format_decision import bp as format_decision_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(screening_run_bp)
api.register_blueprint(resolve_manifest_bp)
api.register_blueprint(compact_receipt_bp)
api.register_blueprint(compact_summary_bp)
api.register_blueprint(prune_roster_bp)
api.register_blueprint(rotate_screening_bp)
api.register_blueprint(fetch_roster_bp)
api.register_blueprint(format_decision_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
