import os
from flask import Flask

from alert_route import bp as alert_route_bp
from reconcile_digest import bp as reconcile_digest_bp
from resolve_bundle import bp as resolve_bundle_bp
from annotate_index import bp as annotate_index_bp
from export_record import bp as export_record_bp
from normalize_alert import bp as normalize_alert_bp
from normalize_index import bp as normalize_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(alert_route_bp)
app.register_blueprint(reconcile_digest_bp)
app.register_blueprint(resolve_bundle_bp)
app.register_blueprint(annotate_index_bp)
app.register_blueprint(export_record_bp)
app.register_blueprint(normalize_alert_bp)
app.register_blueprint(normalize_index_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
