import os
from flask import Flask

from approval_request import bp as approval_request_bp
from publish_roster import bp as publish_roster_bp
from validate_release import bp as validate_release_bp
from export_profile import bp as export_profile_bp
from compact_manifest import bp as compact_manifest_bp
from resolve_record import bp as resolve_record_bp
from prune_digest import bp as prune_digest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(approval_request_bp)
app.register_blueprint(publish_roster_bp)
app.register_blueprint(validate_release_bp)
app.register_blueprint(export_profile_bp)
app.register_blueprint(compact_manifest_bp)
app.register_blueprint(resolve_record_bp)
app.register_blueprint(prune_digest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
