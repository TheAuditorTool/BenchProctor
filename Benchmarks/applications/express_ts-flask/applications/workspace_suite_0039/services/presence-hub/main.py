import os
from flask import Flask

from presence_track import bp as presence_track_bp
from verify_membership import bp as verify_membership_bp
from prune_threshold import bp as prune_threshold_bp
from enrich_membership import bp as enrich_membership_bp
from reconcile_summary import bp as reconcile_summary_bp
from compact_comment import bp as compact_comment_bp
from export_profile import bp as export_profile_bp
from normalize_roster import bp as normalize_roster_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(presence_track_bp)
app.register_blueprint(verify_membership_bp)
app.register_blueprint(prune_threshold_bp)
app.register_blueprint(enrich_membership_bp)
app.register_blueprint(reconcile_summary_bp)
app.register_blueprint(compact_comment_bp)
app.register_blueprint(export_profile_bp)
app.register_blueprint(normalize_roster_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
