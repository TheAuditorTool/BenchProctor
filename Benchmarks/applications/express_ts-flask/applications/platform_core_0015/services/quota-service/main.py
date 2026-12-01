import os
from flask import Flask

from quota_enforce import bp as quota_enforce_bp
from normalize_roster import bp as normalize_roster_bp
from archive_flag import bp as archive_flag_bp
from verify_profile import bp as verify_profile_bp
from validate_batch import bp as validate_batch_bp
from resolve_snapshot import bp as resolve_snapshot_bp
from prune_header import bp as prune_header_bp
from merge_flag import bp as merge_flag_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(quota_enforce_bp)
app.register_blueprint(normalize_roster_bp)
app.register_blueprint(archive_flag_bp)
app.register_blueprint(verify_profile_bp)
app.register_blueprint(validate_batch_bp)
app.register_blueprint(resolve_snapshot_bp)
app.register_blueprint(prune_header_bp)
app.register_blueprint(merge_flag_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
