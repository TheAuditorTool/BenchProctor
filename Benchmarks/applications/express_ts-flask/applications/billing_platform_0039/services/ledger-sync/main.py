import os
from flask import Flask

from ledger_post import bp as ledger_post_bp
from fetch_profile import bp as fetch_profile_bp
from verify_config import bp as verify_config_bp
from validate_profile import bp as validate_profile_bp
from normalize_bundle import bp as normalize_bundle_bp
from enrich_summary import bp as enrich_summary_bp
from verify_bundle import bp as verify_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(ledger_post_bp)
app.register_blueprint(fetch_profile_bp)
app.register_blueprint(verify_config_bp)
app.register_blueprint(validate_profile_bp)
app.register_blueprint(normalize_bundle_bp)
app.register_blueprint(enrich_summary_bp)
app.register_blueprint(verify_bundle_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
