import os
from flask import Blueprint, Flask

from partner_register import bp as partner_register_bp
from merge_summary import bp as merge_summary_bp
from fetch_profile import bp as fetch_profile_bp
from audit_header import bp as audit_header_bp
from collect_digest import bp as collect_digest_bp
from audit_partner import bp as audit_partner_bp
from summarize_roster import bp as summarize_roster_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(partner_register_bp)
api.register_blueprint(merge_summary_bp)
api.register_blueprint(fetch_profile_bp)
api.register_blueprint(audit_header_bp)
api.register_blueprint(collect_digest_bp)
api.register_blueprint(audit_partner_bp)
api.register_blueprint(summarize_roster_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
