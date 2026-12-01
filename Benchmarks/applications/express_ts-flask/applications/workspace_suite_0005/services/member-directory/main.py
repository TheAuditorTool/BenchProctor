import os
from flask import Flask

from member_invite import bp as member_invite_bp
from fetch_checkpoint import bp as fetch_checkpoint_bp
from summarize_index import bp as summarize_index_bp
from normalize_config import bp as normalize_config_bp
from render_window import bp as render_window_bp
from enrich_membership import bp as enrich_membership_bp
from publish_checkpoint import bp as publish_checkpoint_bp
from prune_window import bp as prune_window_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(member_invite_bp)
app.register_blueprint(fetch_checkpoint_bp)
app.register_blueprint(summarize_index_bp)
app.register_blueprint(normalize_config_bp)
app.register_blueprint(render_window_bp)
app.register_blueprint(enrich_membership_bp)
app.register_blueprint(publish_checkpoint_bp)
app.register_blueprint(prune_window_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
