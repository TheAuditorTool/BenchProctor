import os
from flask import Blueprint, Flask

from macro_apply import bp as macro_apply_bp
from verify_survey import bp as verify_survey_bp
from audit_header import bp as audit_header_bp
from load_batch import bp as load_batch_bp
from verify_policy import bp as verify_policy_bp
from validate_summary import bp as validate_summary_bp
from reconcile_survey import bp as reconcile_survey_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(macro_apply_bp)
api.register_blueprint(verify_survey_bp)
api.register_blueprint(audit_header_bp)
api.register_blueprint(load_batch_bp)
api.register_blueprint(verify_policy_bp)
api.register_blueprint(validate_summary_bp)
api.register_blueprint(reconcile_survey_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
