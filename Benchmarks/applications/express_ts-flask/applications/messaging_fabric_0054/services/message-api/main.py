import os
from flask import Flask

from message_publish import bp as message_publish_bp
from enrich_delivery import bp as enrich_delivery_bp
from render_subscription import bp as render_subscription_bp
from reconcile_manifest import bp as reconcile_manifest_bp
from resolve_report import bp as resolve_report_bp
from resolve_manifest import bp as resolve_manifest_bp
from prune_threshold import bp as prune_threshold_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(message_publish_bp)
app.register_blueprint(enrich_delivery_bp)
app.register_blueprint(render_subscription_bp)
app.register_blueprint(reconcile_manifest_bp)
app.register_blueprint(resolve_report_bp)
app.register_blueprint(resolve_manifest_bp)
app.register_blueprint(prune_threshold_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
