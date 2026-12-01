import os
from flask import Flask

from manifest_build import bp as manifest_build_bp
from normalize_waybill import bp as normalize_waybill_bp
from rotate_shipment import bp as rotate_shipment_bp
from resolve_digest import bp as resolve_digest_bp
from verify_roster import bp as verify_roster_bp
from render_config import bp as render_config_bp
from annotate_policy import bp as annotate_policy_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(manifest_build_bp)
app.register_blueprint(normalize_waybill_bp)
app.register_blueprint(rotate_shipment_bp)
app.register_blueprint(resolve_digest_bp)
app.register_blueprint(verify_roster_bp)
app.register_blueprint(render_config_bp)
app.register_blueprint(annotate_policy_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
