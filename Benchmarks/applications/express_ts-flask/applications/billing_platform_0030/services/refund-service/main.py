import os
from flask import Flask

from refund_issue import bp as refund_issue_bp
from export_snapshot import bp as export_snapshot_bp
from merge_checkpoint import bp as merge_checkpoint_bp
from merge_dunning import bp as merge_dunning_bp
from fetch_bundle import bp as fetch_bundle_bp
from resolve_config import bp as resolve_config_bp
from fetch_record import bp as fetch_record_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(refund_issue_bp)
app.register_blueprint(export_snapshot_bp)
app.register_blueprint(merge_checkpoint_bp)
app.register_blueprint(merge_dunning_bp)
app.register_blueprint(fetch_bundle_bp)
app.register_blueprint(resolve_config_bp)
app.register_blueprint(fetch_record_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
