import os
from flask import Flask

from return_request import bp as return_request_bp
from archive_batch import bp as archive_batch_bp
from archive_policy import bp as archive_policy_bp
from load_schedule import bp as load_schedule_bp
from reconcile_config import bp as reconcile_config_bp
from summarize_index import bp as summarize_index_bp
from format_record import bp as format_record_bp
from build_schedule import bp as build_schedule_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (return_request_bp, archive_batch_bp, archive_policy_bp, load_schedule_bp, reconcile_config_bp, summarize_index_bp, format_record_bp, build_schedule_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
