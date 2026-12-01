import os
from flask import Flask

from risk_score import bp as risk_score_bp
from resolve_schedule import bp as resolve_schedule_bp
from archive_case import bp as archive_case_bp
from format_header import bp as format_header_bp
from publish_index import bp as publish_index_bp
from verify_profile import bp as verify_profile_bp
from verify_receipt import bp as verify_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(risk_score_bp)
app.register_blueprint(resolve_schedule_bp)
app.register_blueprint(archive_case_bp)
app.register_blueprint(format_header_bp)
app.register_blueprint(publish_index_bp)
app.register_blueprint(verify_profile_bp)
app.register_blueprint(verify_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
