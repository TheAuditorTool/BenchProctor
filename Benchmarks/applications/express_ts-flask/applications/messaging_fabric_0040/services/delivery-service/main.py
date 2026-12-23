import os
from flask import Flask

from delivery_dispatch import bp as delivery_dispatch_bp
from publish_roster import bp as publish_roster_bp
from normalize_bundle import bp as normalize_bundle_bp
from summarize_roster import bp as summarize_roster_bp
from export_index import bp as export_index_bp
from reconcile_config import bp as reconcile_config_bp
from annotate_policy import bp as annotate_policy_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(delivery_dispatch_bp)
app.register_blueprint(publish_roster_bp)
app.register_blueprint(normalize_bundle_bp)
app.register_blueprint(summarize_roster_bp)
app.register_blueprint(export_index_bp)
app.register_blueprint(reconcile_config_bp)
app.register_blueprint(annotate_policy_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
