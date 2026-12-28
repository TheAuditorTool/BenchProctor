import os
from flask import Flask

from audit_append import bp as audit_append_bp
from prune_summary import bp as prune_summary_bp
from normalize_quota import bp as normalize_quota_bp
from fetch_checkpoint import bp as fetch_checkpoint_bp
from merge_flag import bp as merge_flag_bp
from enrich_schedule import bp as enrich_schedule_bp
from merge_receipt import bp as merge_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(audit_append_bp)
app.register_blueprint(prune_summary_bp)
app.register_blueprint(normalize_quota_bp)
app.register_blueprint(fetch_checkpoint_bp)
app.register_blueprint(merge_flag_bp)
app.register_blueprint(enrich_schedule_bp)
app.register_blueprint(merge_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
