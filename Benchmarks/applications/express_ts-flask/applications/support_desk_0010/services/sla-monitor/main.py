import os
from flask import Flask

from sla_check import bp as sla_check_bp
from enrich_macro import bp as enrich_macro_bp
from verify_config import bp as verify_config_bp
from validate_threshold import bp as validate_threshold_bp
from summarize_escalation import bp as summarize_escalation_bp
from fetch_summary import bp as fetch_summary_bp
from summarize_receipt import bp as summarize_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(sla_check_bp)
app.register_blueprint(enrich_macro_bp)
app.register_blueprint(verify_config_bp)
app.register_blueprint(validate_threshold_bp)
app.register_blueprint(summarize_escalation_bp)
app.register_blueprint(fetch_summary_bp)
app.register_blueprint(summarize_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
