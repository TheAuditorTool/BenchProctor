import os
from flask import Blueprint, Flask

from archive_store import bp as archive_store_bp
from compact_batch import bp as compact_batch_bp
from publish_bundle import bp as publish_bundle_bp
from enrich_receipt import bp as enrich_receipt_bp
from enrich_bundle import bp as enrich_bundle_bp
from resolve_checkpoint import bp as resolve_checkpoint_bp
from prune_redaction import bp as prune_redaction_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(archive_store_bp)
api.register_blueprint(compact_batch_bp)
api.register_blueprint(publish_bundle_bp)
api.register_blueprint(enrich_receipt_bp)
api.register_blueprint(enrich_bundle_bp)
api.register_blueprint(resolve_checkpoint_bp)
api.register_blueprint(prune_redaction_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
