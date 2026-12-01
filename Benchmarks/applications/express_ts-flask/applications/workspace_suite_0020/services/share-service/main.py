import os
from flask import Flask

from share_grant import bp as share_grant_bp
from render_workspace import bp as render_workspace_bp
from render_threshold import bp as render_threshold_bp
from summarize_record import bp as summarize_record_bp
from compact_record import bp as compact_record_bp
from archive_roster import bp as archive_roster_bp
from collect_index import bp as collect_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(share_grant_bp)
app.register_blueprint(render_workspace_bp)
app.register_blueprint(render_threshold_bp)
app.register_blueprint(summarize_record_bp)
app.register_blueprint(compact_record_bp)
app.register_blueprint(archive_roster_bp)
app.register_blueprint(collect_index_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
