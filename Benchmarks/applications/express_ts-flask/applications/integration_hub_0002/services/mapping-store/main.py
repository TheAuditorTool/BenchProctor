import os
from flask import Flask

from field_mapping import bp as field_mapping_bp
from load_mapping import bp as load_mapping_bp
from build_policy import bp as build_policy_bp
from archive_batch import bp as archive_batch_bp
from normalize_window import bp as normalize_window_bp
from merge_record import bp as merge_record_bp
from normalize_receipt import bp as normalize_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(field_mapping_bp)
app.register_blueprint(load_mapping_bp)
app.register_blueprint(build_policy_bp)
app.register_blueprint(archive_batch_bp)
app.register_blueprint(normalize_window_bp)
app.register_blueprint(merge_record_bp)
app.register_blueprint(normalize_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
