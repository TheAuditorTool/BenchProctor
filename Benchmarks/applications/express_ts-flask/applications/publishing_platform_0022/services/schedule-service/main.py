import os
from flask import Flask

from publish_schedule import bp as publish_schedule_bp
from merge_roster import bp as merge_roster_bp
from render_receipt import bp as render_receipt_bp
from enrich_threshold import bp as enrich_threshold_bp
from collect_policy import bp as collect_policy_bp
from format_batch import bp as format_batch_bp
from render_checkpoint import bp as render_checkpoint_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (publish_schedule_bp, merge_roster_bp, render_receipt_bp, enrich_threshold_bp, collect_policy_bp, format_batch_bp, render_checkpoint_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
