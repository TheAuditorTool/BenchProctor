import os
from flask import Blueprint, Flask

from payout_schedule import bp as payout_schedule_bp
from publish_profile import bp as publish_profile_bp
from load_profile import bp as load_profile_bp
from format_batch import bp as format_batch_bp
from verify_receipt import bp as verify_receipt_bp
from publish_snapshot import bp as publish_snapshot_bp
from summarize_mandate import bp as summarize_mandate_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(payout_schedule_bp)
api.register_blueprint(publish_profile_bp)
api.register_blueprint(load_profile_bp)
api.register_blueprint(format_batch_bp)
api.register_blueprint(verify_receipt_bp)
api.register_blueprint(publish_snapshot_bp)
api.register_blueprint(summarize_mandate_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
