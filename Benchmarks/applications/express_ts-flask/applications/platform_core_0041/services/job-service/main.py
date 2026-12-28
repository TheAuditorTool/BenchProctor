import os
from flask import Blueprint, Flask

from job_schedule import bp as job_schedule_bp
from normalize_index import bp as normalize_index_bp
from compact_summary import bp as compact_summary_bp
from render_quota import bp as render_quota_bp
from verify_bundle import bp as verify_bundle_bp
from validate_quota import bp as validate_quota_bp
from collect_record import bp as collect_record_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(job_schedule_bp)
api.register_blueprint(normalize_index_bp)
api.register_blueprint(compact_summary_bp)
api.register_blueprint(render_quota_bp)
api.register_blueprint(verify_bundle_bp)
api.register_blueprint(validate_quota_bp)
api.register_blueprint(collect_record_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
