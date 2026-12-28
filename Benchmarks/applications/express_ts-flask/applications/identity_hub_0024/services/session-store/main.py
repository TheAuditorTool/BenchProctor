import os
from flask import Flask

from session_create import bp as session_create_bp
from reconcile_index import bp as reconcile_index_bp
from load_summary import bp as load_summary_bp
from prune_header import bp as prune_header_bp
from publish_token import bp as publish_token_bp
from archive_bundle import bp as archive_bundle_bp
from render_index import bp as render_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (session_create_bp, reconcile_index_bp, load_summary_bp, prune_header_bp, publish_token_bp, archive_bundle_bp, render_index_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
