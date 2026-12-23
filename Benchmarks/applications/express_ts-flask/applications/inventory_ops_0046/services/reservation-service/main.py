import os
from flask import Blueprint, Flask

from reservation_hold import bp as reservation_hold_bp
from fetch_allocation import bp as fetch_allocation_bp
from load_roster import bp as load_roster_bp
from archive_bundle import bp as archive_bundle_bp
from load_report import bp as load_report_bp
from validate_checkpoint import bp as validate_checkpoint_bp
from rotate_profile import bp as rotate_profile_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(reservation_hold_bp)
api.register_blueprint(fetch_allocation_bp)
api.register_blueprint(load_roster_bp)
api.register_blueprint(archive_bundle_bp)
api.register_blueprint(load_report_bp)
api.register_blueprint(validate_checkpoint_bp)
api.register_blueprint(rotate_profile_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
