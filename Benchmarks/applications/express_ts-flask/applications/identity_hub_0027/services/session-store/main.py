import os
from flask import Flask

from session_create import bp as session_create_bp
from load_record import bp as load_record_bp
from validate_receipt import bp as validate_receipt_bp
from merge_profile import bp as merge_profile_bp
from archive_summary import bp as archive_summary_bp
from rotate_record import bp as rotate_record_bp
from collect_policy import bp as collect_policy_bp
from prune_receipt import bp as prune_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(session_create_bp)
app.register_blueprint(load_record_bp)
app.register_blueprint(validate_receipt_bp)
app.register_blueprint(merge_profile_bp)
app.register_blueprint(archive_summary_bp)
app.register_blueprint(rotate_record_bp)
app.register_blueprint(collect_policy_bp)
app.register_blueprint(prune_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
