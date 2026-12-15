import os
from flask import Flask

from thumbnail_render import bp as thumbnail_render_bp
from load_ledger import bp as load_ledger_bp
from annotate_checkpoint import bp as annotate_checkpoint_bp
from summarize_snapshot import bp as summarize_snapshot_bp
from publish_snapshot import bp as publish_snapshot_bp
from annotate_record import bp as annotate_record_bp
from archive_policy import bp as archive_policy_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(thumbnail_render_bp)
app.register_blueprint(load_ledger_bp)
app.register_blueprint(annotate_checkpoint_bp)
app.register_blueprint(summarize_snapshot_bp)
app.register_blueprint(publish_snapshot_bp)
app.register_blueprint(annotate_record_bp)
app.register_blueprint(archive_policy_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
