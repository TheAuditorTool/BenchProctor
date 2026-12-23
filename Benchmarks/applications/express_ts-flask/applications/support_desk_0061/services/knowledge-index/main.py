import os
from flask import Flask

from knowledge_search import bp as knowledge_search_bp
from archive_ledger import bp as archive_ledger_bp
from publish_escalation import bp as publish_escalation_bp
from validate_schedule import bp as validate_schedule_bp
from fetch_summary import bp as fetch_summary_bp
from collect_ledger import bp as collect_ledger_bp
from enrich_manifest import bp as enrich_manifest_bp
from normalize_manifest import bp as normalize_manifest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(knowledge_search_bp)
app.register_blueprint(archive_ledger_bp)
app.register_blueprint(publish_escalation_bp)
app.register_blueprint(validate_schedule_bp)
app.register_blueprint(fetch_summary_bp)
app.register_blueprint(collect_ledger_bp)
app.register_blueprint(enrich_manifest_bp)
app.register_blueprint(normalize_manifest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
