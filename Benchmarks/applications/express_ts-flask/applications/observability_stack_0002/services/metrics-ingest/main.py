import os
from flask import Flask

from metric_ingest import bp as metric_ingest_bp
from fetch_policy import bp as fetch_policy_bp
from validate_threshold import bp as validate_threshold_bp
from format_receipt import bp as format_receipt_bp
from enrich_config import bp as enrich_config_bp
from archive_index import bp as archive_index_bp
from normalize_digest import bp as normalize_digest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(metric_ingest_bp)
app.register_blueprint(fetch_policy_bp)
app.register_blueprint(validate_threshold_bp)
app.register_blueprint(format_receipt_bp)
app.register_blueprint(enrich_config_bp)
app.register_blueprint(archive_index_bp)
app.register_blueprint(normalize_digest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
