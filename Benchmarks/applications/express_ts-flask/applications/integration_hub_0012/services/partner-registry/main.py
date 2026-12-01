import os
from flask import Flask

from partner_register import bp as partner_register_bp
from normalize_mapping import bp as normalize_mapping_bp
from validate_threshold import bp as validate_threshold_bp
from validate_digest import bp as validate_digest_bp
from annotate_policy import bp as annotate_policy_bp
from load_schedule import bp as load_schedule_bp
from validate_summary import bp as validate_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(partner_register_bp)
app.register_blueprint(normalize_mapping_bp)
app.register_blueprint(validate_threshold_bp)
app.register_blueprint(validate_digest_bp)
app.register_blueprint(annotate_policy_bp)
app.register_blueprint(load_schedule_bp)
app.register_blueprint(validate_summary_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
