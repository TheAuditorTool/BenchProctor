import os
from flask import Flask

from model_apply import bp as model_apply_bp
from collect_schedule import bp as collect_schedule_bp
from export_summary import bp as export_summary_bp
from reconcile_schedule import bp as reconcile_schedule_bp
from verify_digest import bp as verify_digest_bp
from prune_index import bp as prune_index_bp
from export_snapshot import bp as export_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(model_apply_bp)
app.register_blueprint(collect_schedule_bp)
app.register_blueprint(export_summary_bp)
app.register_blueprint(reconcile_schedule_bp)
app.register_blueprint(verify_digest_bp)
app.register_blueprint(prune_index_bp)
app.register_blueprint(export_snapshot_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
