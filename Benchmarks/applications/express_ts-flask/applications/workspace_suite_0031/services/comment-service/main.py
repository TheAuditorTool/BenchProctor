import os
from flask import Blueprint, Flask

from comment_post import bp as comment_post_bp
from summarize_workspace import bp as summarize_workspace_bp
from render_index import bp as render_index_bp
from build_bundle import bp as build_bundle_bp
from prune_comment import bp as prune_comment_bp
from load_record import bp as load_record_bp
from enrich_threshold import bp as enrich_threshold_bp
from audit_summary import bp as audit_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(comment_post_bp)
api.register_blueprint(summarize_workspace_bp)
api.register_blueprint(render_index_bp)
api.register_blueprint(build_bundle_bp)
api.register_blueprint(prune_comment_bp)
api.register_blueprint(load_record_bp)
api.register_blueprint(enrich_threshold_bp)
api.register_blueprint(audit_summary_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
