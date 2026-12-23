import os
from flask import Flask

from canary_promote import bp as canary_promote_bp
from collect_summary import bp as collect_summary_bp
from format_approval import bp as format_approval_bp
from enrich_policy import bp as enrich_policy_bp
from annotate_window import bp as annotate_window_bp
from publish_release import bp as publish_release_bp
from verify_approval import bp as verify_approval_bp
from publish_bundle import bp as publish_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(canary_promote_bp)
app.register_blueprint(collect_summary_bp)
app.register_blueprint(format_approval_bp)
app.register_blueprint(enrich_policy_bp)
app.register_blueprint(annotate_window_bp)
app.register_blueprint(publish_release_bp)
app.register_blueprint(verify_approval_bp)
app.register_blueprint(publish_bundle_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
