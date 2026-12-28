import os
from flask import Blueprint, Flask

from statement_build import bp as statement_build_bp
from format_profile import bp as format_profile_bp
from collect_threshold import bp as collect_threshold_bp
from collect_manifest import bp as collect_manifest_bp
from normalize_roster import bp as normalize_roster_bp
from rotate_index import bp as rotate_index_bp
from annotate_batch import bp as annotate_batch_bp
from render_bundle import bp as render_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(statement_build_bp)
api.register_blueprint(format_profile_bp)
api.register_blueprint(collect_threshold_bp)
api.register_blueprint(collect_manifest_bp)
api.register_blueprint(normalize_roster_bp)
api.register_blueprint(rotate_index_bp)
api.register_blueprint(annotate_batch_bp)
api.register_blueprint(render_bundle_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
