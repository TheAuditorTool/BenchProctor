import os
from flask import Blueprint, Flask

from partner_register import bp as partner_register_bp
from collect_window import bp as collect_window_bp
from fetch_header import bp as fetch_header_bp
from format_webhook import bp as format_webhook_bp
from verify_policy import bp as verify_policy_bp
from summarize_config import bp as summarize_config_bp
from annotate_profile import bp as annotate_profile_bp
from render_partner import bp as render_partner_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(partner_register_bp)
api.register_blueprint(collect_window_bp)
api.register_blueprint(fetch_header_bp)
api.register_blueprint(format_webhook_bp)
api.register_blueprint(verify_policy_bp)
api.register_blueprint(summarize_config_bp)
api.register_blueprint(annotate_profile_bp)
api.register_blueprint(render_partner_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
