import os
from flask import Blueprint, Flask

from document_edit import bp as document_edit_bp
from normalize_ledger import bp as normalize_ledger_bp
from export_window import bp as export_window_bp
from resolve_membership import bp as resolve_membership_bp
from publish_roster import bp as publish_roster_bp
from enrich_bundle import bp as enrich_bundle_bp
from enrich_header import bp as enrich_header_bp
from render_digest import bp as render_digest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(document_edit_bp)
api.register_blueprint(normalize_ledger_bp)
api.register_blueprint(export_window_bp)
api.register_blueprint(resolve_membership_bp)
api.register_blueprint(publish_roster_bp)
api.register_blueprint(enrich_bundle_bp)
api.register_blueprint(enrich_header_bp)
api.register_blueprint(render_digest_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
