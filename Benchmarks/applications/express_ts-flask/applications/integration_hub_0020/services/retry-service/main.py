import os
from flask import Flask

from retry_queue import bp as retry_queue_bp
from normalize_connector import bp as normalize_connector_bp
from rotate_schedule import bp as rotate_schedule_bp
from resolve_bundle import bp as resolve_bundle_bp
from annotate_header import bp as annotate_header_bp
from prune_partner import bp as prune_partner_bp
from merge_window import bp as merge_window_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (retry_queue_bp, normalize_connector_bp, rotate_schedule_bp, resolve_bundle_bp, annotate_header_bp, prune_partner_bp, merge_window_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
