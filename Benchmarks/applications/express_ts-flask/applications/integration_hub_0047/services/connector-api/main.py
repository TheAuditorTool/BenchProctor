import os
from flask import Flask

from connector_invoke import bp as connector_invoke_bp
from summarize_batch import bp as summarize_batch_bp
from validate_manifest import bp as validate_manifest_bp
from normalize_mapping import bp as normalize_mapping_bp
from enrich_roster import bp as enrich_roster_bp
from prune_roster import bp as prune_roster_bp
from merge_header import bp as merge_header_bp
from summarize_webhook import bp as summarize_webhook_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(connector_invoke_bp)
app.register_blueprint(summarize_batch_bp)
app.register_blueprint(validate_manifest_bp)
app.register_blueprint(normalize_mapping_bp)
app.register_blueprint(enrich_roster_bp)
app.register_blueprint(prune_roster_bp)
app.register_blueprint(merge_header_bp)
app.register_blueprint(summarize_webhook_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
