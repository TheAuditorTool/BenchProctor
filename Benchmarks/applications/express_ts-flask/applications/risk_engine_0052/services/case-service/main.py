import os
from flask import Flask

from case_open import bp as case_open_bp
from reconcile_case import bp as reconcile_case_bp
from format_config import bp as format_config_bp
from fetch_config import bp as fetch_config_bp
from rotate_index import bp as rotate_index_bp
from prune_checkpoint import bp as prune_checkpoint_bp
from publish_report import bp as publish_report_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (case_open_bp, reconcile_case_bp, format_config_bp, fetch_config_bp, rotate_index_bp, prune_checkpoint_bp, publish_report_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
