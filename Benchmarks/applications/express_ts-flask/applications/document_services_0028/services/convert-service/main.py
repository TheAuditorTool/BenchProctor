import os
from flask import Flask

from convert_job import bp as convert_job_bp
from format_summary import bp as format_summary_bp
from compact_signature import bp as compact_signature_bp
from validate_schedule import bp as validate_schedule_bp
from verify_schedule import bp as verify_schedule_bp
from format_index import bp as format_index_bp
from compact_policy import bp as compact_policy_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (convert_job_bp, format_summary_bp, compact_signature_bp, validate_schedule_bp, verify_schedule_bp, format_index_bp, compact_policy_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
