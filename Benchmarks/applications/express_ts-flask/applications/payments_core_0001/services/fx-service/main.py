import os
from flask import Flask

from fx_convert import bp as fx_convert_bp
from render_threshold import bp as render_threshold_bp
from publish_roster import bp as publish_roster_bp
from annotate_header import bp as annotate_header_bp
from enrich_mandate import bp as enrich_mandate_bp
from resolve_profile import bp as resolve_profile_bp
from export_digest import bp as export_digest_bp
from enrich_snapshot import bp as enrich_snapshot_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(fx_convert_bp)
app.register_blueprint(render_threshold_bp)
app.register_blueprint(publish_roster_bp)
app.register_blueprint(annotate_header_bp)
app.register_blueprint(enrich_mandate_bp)
app.register_blueprint(resolve_profile_bp)
app.register_blueprint(export_digest_bp)
app.register_blueprint(enrich_snapshot_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
