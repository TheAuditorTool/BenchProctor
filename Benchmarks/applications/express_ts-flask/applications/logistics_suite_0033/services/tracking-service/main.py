import os
from flask import Flask

from tracking_poll import bp as tracking_poll_bp
from audit_digest import bp as audit_digest_bp
from normalize_bundle import bp as normalize_bundle_bp
from annotate_profile import bp as annotate_profile_bp
from validate_threshold import bp as validate_threshold_bp
from enrich_index import bp as enrich_index_bp
from summarize_label import bp as summarize_label_bp
from render_receipt import bp as render_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(tracking_poll_bp)
app.register_blueprint(audit_digest_bp)
app.register_blueprint(normalize_bundle_bp)
app.register_blueprint(annotate_profile_bp)
app.register_blueprint(validate_threshold_bp)
app.register_blueprint(enrich_index_bp)
app.register_blueprint(summarize_label_bp)
app.register_blueprint(render_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
