import os
from flask import Blueprint, Flask

from dunning_notice import bp as dunning_notice_bp
from build_charge import bp as build_charge_bp
from annotate_roster import bp as annotate_roster_bp
from annotate_report import bp as annotate_report_bp
from fetch_window import bp as fetch_window_bp
from rotate_header import bp as rotate_header_bp
from annotate_digest import bp as annotate_digest_bp
from rotate_roster import bp as rotate_roster_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(dunning_notice_bp)
api.register_blueprint(build_charge_bp)
api.register_blueprint(annotate_roster_bp)
api.register_blueprint(annotate_report_bp)
api.register_blueprint(fetch_window_bp)
api.register_blueprint(rotate_header_bp)
api.register_blueprint(annotate_digest_bp)
api.register_blueprint(rotate_roster_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
