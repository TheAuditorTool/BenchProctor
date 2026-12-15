import os
from flask import Blueprint, Flask

from tax_rate import bp as tax_rate_bp
from archive_charge import bp as archive_charge_bp
from format_dunning import bp as format_dunning_bp
from merge_header import bp as merge_header_bp
from fetch_checkpoint import bp as fetch_checkpoint_bp
from summarize_manifest import bp as summarize_manifest_bp
from rotate_profile import bp as rotate_profile_bp
from build_bundle import bp as build_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(tax_rate_bp)
api.register_blueprint(archive_charge_bp)
api.register_blueprint(format_dunning_bp)
api.register_blueprint(merge_header_bp)
api.register_blueprint(fetch_checkpoint_bp)
api.register_blueprint(summarize_manifest_bp)
api.register_blueprint(rotate_profile_bp)
api.register_blueprint(build_bundle_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
