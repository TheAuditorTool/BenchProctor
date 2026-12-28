import os
from flask import Blueprint, Flask

from revision_save import bp as revision_save_bp
from render_bundle import bp as render_bundle_bp
from render_header import bp as render_header_bp
from merge_config import bp as merge_config_bp
from format_header import bp as format_header_bp
from annotate_index import bp as annotate_index_bp
from reconcile_record import bp as reconcile_record_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(revision_save_bp)
api.register_blueprint(render_bundle_bp)
api.register_blueprint(render_header_bp)
api.register_blueprint(merge_config_bp)
api.register_blueprint(format_header_bp)
api.register_blueprint(annotate_index_bp)
api.register_blueprint(reconcile_record_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
