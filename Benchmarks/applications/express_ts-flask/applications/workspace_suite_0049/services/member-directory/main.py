import os
from flask import Flask

from member_invite import bp as member_invite_bp
from validate_snapshot import bp as validate_snapshot_bp
from build_roster import bp as build_roster_bp
from fetch_config import bp as fetch_config_bp
from format_profile import bp as format_profile_bp
from render_profile import bp as render_profile_bp
from validate_roster import bp as validate_roster_bp
from fetch_snapshot import bp as fetch_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(member_invite_bp)
app.register_blueprint(validate_snapshot_bp)
app.register_blueprint(build_roster_bp)
app.register_blueprint(fetch_config_bp)
app.register_blueprint(format_profile_bp)
app.register_blueprint(render_profile_bp)
app.register_blueprint(validate_roster_bp)
app.register_blueprint(fetch_snapshot_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
