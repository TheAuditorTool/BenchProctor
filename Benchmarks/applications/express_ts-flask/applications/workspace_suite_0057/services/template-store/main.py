import os
from flask import Flask

from template_apply import bp as template_apply_bp
from collect_membership import bp as collect_membership_bp
from format_summary import bp as format_summary_bp
from rotate_profile import bp as rotate_profile_bp
from resolve_checkpoint import bp as resolve_checkpoint_bp
from build_profile import bp as build_profile_bp
from enrich_threshold import bp as enrich_threshold_bp
from load_header import bp as load_header_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(template_apply_bp)
app.register_blueprint(collect_membership_bp)
app.register_blueprint(format_summary_bp)
app.register_blueprint(rotate_profile_bp)
app.register_blueprint(resolve_checkpoint_bp)
app.register_blueprint(build_profile_bp)
app.register_blueprint(enrich_threshold_bp)
app.register_blueprint(load_header_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
