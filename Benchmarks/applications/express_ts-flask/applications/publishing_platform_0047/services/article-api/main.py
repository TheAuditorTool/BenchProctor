import os
from flask import Blueprint, Flask

from article_draft import bp as article_draft_bp
from format_policy import bp as format_policy_bp
from merge_article import bp as merge_article_bp
from publish_schedule import bp as publish_schedule_bp
from export_threshold import bp as export_threshold_bp
from summarize_report import bp as summarize_report_bp
from build_profile import bp as build_profile_bp
from normalize_checkpoint import bp as normalize_checkpoint_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(article_draft_bp)
api.register_blueprint(format_policy_bp)
api.register_blueprint(merge_article_bp)
api.register_blueprint(publish_schedule_bp)
api.register_blueprint(export_threshold_bp)
api.register_blueprint(summarize_report_bp)
api.register_blueprint(build_profile_bp)
api.register_blueprint(normalize_checkpoint_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
