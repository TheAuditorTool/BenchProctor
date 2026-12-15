import os
from flask import Blueprint, Flask

from template_apply import bp as template_apply_bp
from annotate_bundle import bp as annotate_bundle_bp
from format_comment import bp as format_comment_bp
from merge_header import bp as merge_header_bp
from annotate_report import bp as annotate_report_bp
from archive_header import bp as archive_header_bp
from summarize_report import bp as summarize_report_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(template_apply_bp)
api.register_blueprint(annotate_bundle_bp)
api.register_blueprint(format_comment_bp)
api.register_blueprint(merge_header_bp)
api.register_blueprint(annotate_report_bp)
api.register_blueprint(archive_header_bp)
api.register_blueprint(summarize_report_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
