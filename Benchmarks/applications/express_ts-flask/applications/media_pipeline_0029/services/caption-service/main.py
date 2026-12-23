import os
from flask import Flask

from caption_extract import bp as caption_extract_bp
from compact_bundle import bp as compact_bundle_bp
from archive_policy import bp as archive_policy_bp
from compact_config import bp as compact_config_bp
from enrich_digest import bp as enrich_digest_bp
from resolve_manifest import bp as resolve_manifest_bp
from annotate_bundle import bp as annotate_bundle_bp
from audit_index import bp as audit_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (caption_extract_bp, compact_bundle_bp, archive_policy_bp, compact_config_bp, enrich_digest_bp, resolve_manifest_bp, annotate_bundle_bp, audit_index_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
