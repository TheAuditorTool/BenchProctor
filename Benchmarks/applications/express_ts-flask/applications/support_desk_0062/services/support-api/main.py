import os
from flask import Flask

from ticket_create import bp as ticket_create_bp
from resolve_threshold import bp as resolve_threshold_bp
from summarize_profile import bp as summarize_profile_bp
from load_roster import bp as load_roster_bp
from prune_threshold import bp as prune_threshold_bp
from prune_profile import bp as prune_profile_bp
from merge_roster import bp as merge_roster_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(ticket_create_bp)
app.register_blueprint(resolve_threshold_bp)
app.register_blueprint(summarize_profile_bp)
app.register_blueprint(load_roster_bp)
app.register_blueprint(prune_threshold_bp)
app.register_blueprint(prune_profile_bp)
app.register_blueprint(merge_roster_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
