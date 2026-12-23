import os
from flask import Flask

from approval_request import bp as approval_request_bp
from render_index import bp as render_index_bp
from prune_header import bp as prune_header_bp
from normalize_policy import bp as normalize_policy_bp
from enrich_canary import bp as enrich_canary_bp
from normalize_snapshot import bp as normalize_snapshot_bp
from format_release import bp as format_release_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(approval_request_bp)
app.register_blueprint(render_index_bp)
app.register_blueprint(prune_header_bp)
app.register_blueprint(normalize_policy_bp)
app.register_blueprint(enrich_canary_bp)
app.register_blueprint(normalize_snapshot_bp)
app.register_blueprint(format_release_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
