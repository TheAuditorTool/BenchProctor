import os
from flask import Flask

from sla_check import bp as sla_check_bp
from rotate_roster import bp as rotate_roster_bp
from render_roster import bp as render_roster_bp
from enrich_schedule import bp as enrich_schedule_bp
from publish_index import bp as publish_index_bp
from merge_profile import bp as merge_profile_bp
from summarize_config import bp as summarize_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(sla_check_bp)
app.register_blueprint(rotate_roster_bp)
app.register_blueprint(render_roster_bp)
app.register_blueprint(enrich_schedule_bp)
app.register_blueprint(publish_index_bp)
app.register_blueprint(merge_profile_bp)
app.register_blueprint(summarize_config_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
