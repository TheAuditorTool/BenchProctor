import os
from flask import Flask

from wallet_credit import bp as wallet_credit_bp
from merge_threshold import bp as merge_threshold_bp
from export_receipt import bp as export_receipt_bp
from rotate_index import bp as rotate_index_bp
from reconcile_roster import bp as reconcile_roster_bp
from verify_config import bp as verify_config_bp
from archive_threshold import bp as archive_threshold_bp
from load_record import bp as load_record_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (wallet_credit_bp, merge_threshold_bp, export_receipt_bp, rotate_index_bp, reconcile_roster_bp, verify_config_bp, archive_threshold_bp, load_record_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
