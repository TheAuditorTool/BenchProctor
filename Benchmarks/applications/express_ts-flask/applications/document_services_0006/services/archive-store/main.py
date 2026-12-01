import os
from flask import Flask

from archive_store import bp as archive_store_bp
from prune_checkpoint import bp as prune_checkpoint_bp
from publish_window import bp as publish_window_bp
from normalize_report import bp as normalize_report_bp
from verify_roster import bp as verify_roster_bp
from enrich_index import bp as enrich_index_bp
from fetch_batch import bp as fetch_batch_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(archive_store_bp)
app.register_blueprint(prune_checkpoint_bp)
app.register_blueprint(publish_window_bp)
app.register_blueprint(normalize_report_bp)
app.register_blueprint(verify_roster_bp)
app.register_blueprint(enrich_index_bp)
app.register_blueprint(fetch_batch_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
