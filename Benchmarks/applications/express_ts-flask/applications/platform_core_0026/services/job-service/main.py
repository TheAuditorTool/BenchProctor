import os
from flask import Flask

from job_schedule import bp as job_schedule_bp
from rotate_policy import bp as rotate_policy_bp
from fetch_checkpoint import bp as fetch_checkpoint_bp
from prune_batch import bp as prune_batch_bp
from resolve_index import bp as resolve_index_bp
from publish_window import bp as publish_window_bp
from annotate_tenant import bp as annotate_tenant_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (job_schedule_bp, rotate_policy_bp, fetch_checkpoint_bp, prune_batch_bp, resolve_index_bp, publish_window_bp, annotate_tenant_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
