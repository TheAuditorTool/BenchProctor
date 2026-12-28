import os
from flask import Flask

from syndication_push import bp as syndication_push_bp
from summarize_syndication import bp as summarize_syndication_bp
from normalize_profile import bp as normalize_profile_bp
from publish_profile import bp as publish_profile_bp
from build_roster import bp as build_roster_bp
from load_receipt import bp as load_receipt_bp
from compact_window import bp as compact_window_bp
from audit_syndication import bp as audit_syndication_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (syndication_push_bp, summarize_syndication_bp, normalize_profile_bp, publish_profile_bp, build_roster_bp, load_receipt_bp, compact_window_bp, audit_syndication_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
