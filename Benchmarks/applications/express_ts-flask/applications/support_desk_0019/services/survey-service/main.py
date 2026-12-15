import os
from flask import Flask

from survey_send import bp as survey_send_bp
from collect_config import bp as collect_config_bp
from compact_policy import bp as compact_policy_bp
from publish_receipt import bp as publish_receipt_bp
from collect_checkpoint import bp as collect_checkpoint_bp
from verify_profile import bp as verify_profile_bp
from enrich_survey import bp as enrich_survey_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(survey_send_bp)
app.register_blueprint(collect_config_bp)
app.register_blueprint(compact_policy_bp)
app.register_blueprint(publish_receipt_bp)
app.register_blueprint(collect_checkpoint_bp)
app.register_blueprint(verify_profile_bp)
app.register_blueprint(enrich_survey_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
