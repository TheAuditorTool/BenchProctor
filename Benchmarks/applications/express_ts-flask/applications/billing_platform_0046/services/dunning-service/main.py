import os
from flask import Flask

from dunning_notice import bp as dunning_notice_bp
from rotate_receipt import bp as rotate_receipt_bp
from rotate_window import bp as rotate_window_bp
from export_header import bp as export_header_bp
from summarize_digest import bp as summarize_digest_bp
from normalize_record import bp as normalize_record_bp
from rotate_bundle import bp as rotate_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(dunning_notice_bp)
app.register_blueprint(rotate_receipt_bp)
app.register_blueprint(rotate_window_bp)
app.register_blueprint(export_header_bp)
app.register_blueprint(summarize_digest_bp)
app.register_blueprint(normalize_record_bp)
app.register_blueprint(rotate_bundle_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
