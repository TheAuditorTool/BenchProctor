import os
from flask import Blueprint, Flask

from risk_score import bp as risk_score_bp
from compact_receipt import bp as compact_receipt_bp
from export_digest import bp as export_digest_bp
from publish_profile import bp as publish_profile_bp
from normalize_threshold import bp as normalize_threshold_bp
from merge_report import bp as merge_report_bp
from format_index import bp as format_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(risk_score_bp)
api.register_blueprint(compact_receipt_bp)
api.register_blueprint(export_digest_bp)
api.register_blueprint(publish_profile_bp)
api.register_blueprint(normalize_threshold_bp)
api.register_blueprint(merge_report_bp)
api.register_blueprint(format_index_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
