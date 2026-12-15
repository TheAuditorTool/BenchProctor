import os
from flask import Flask

from checkout_session import bp as checkout_session_bp
from collect_threshold import bp as collect_threshold_bp
from build_schedule import bp as build_schedule_bp
from publish_threshold import bp as publish_threshold_bp
from enrich_window import bp as enrich_window_bp
from collect_manifest import bp as collect_manifest_bp
from enrich_roster import bp as enrich_roster_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(checkout_session_bp)
app.register_blueprint(collect_threshold_bp)
app.register_blueprint(build_schedule_bp)
app.register_blueprint(publish_threshold_bp)
app.register_blueprint(enrich_window_bp)
app.register_blueprint(collect_manifest_bp)
app.register_blueprint(enrich_roster_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
