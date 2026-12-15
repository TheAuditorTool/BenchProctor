import os
from flask import Blueprint, Flask

from changelog_build import bp as changelog_build_bp
from normalize_window import bp as normalize_window_bp
from rotate_report import bp as rotate_report_bp
from annotate_window import bp as annotate_window_bp
from fetch_record import bp as fetch_record_bp
from resolve_roster import bp as resolve_roster_bp
from compact_threshold import bp as compact_threshold_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(changelog_build_bp)
api.register_blueprint(normalize_window_bp)
api.register_blueprint(rotate_report_bp)
api.register_blueprint(annotate_window_bp)
api.register_blueprint(fetch_record_bp)
api.register_blueprint(resolve_roster_bp)
api.register_blueprint(compact_threshold_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
