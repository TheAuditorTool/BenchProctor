import os
from flask import Flask

from payment_capture import bp as payment_capture_bp
from validate_roster import bp as validate_roster_bp
from resolve_receipt import bp as resolve_receipt_bp
from archive_digest import bp as archive_digest_bp
from render_policy import bp as render_policy_bp
from annotate_batch import bp as annotate_batch_bp
from render_bundle import bp as render_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(payment_capture_bp)
app.register_blueprint(validate_roster_bp)
app.register_blueprint(resolve_receipt_bp)
app.register_blueprint(archive_digest_bp)
app.register_blueprint(render_policy_bp)
app.register_blueprint(annotate_batch_bp)
app.register_blueprint(render_bundle_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
