import os
from flask import Flask

from promo_apply import bp as promo_apply_bp
from rotate_index import bp as rotate_index_bp
from merge_config import bp as merge_config_bp
from summarize_schedule import bp as summarize_schedule_bp
from audit_record import bp as audit_record_bp
from render_manifest import bp as render_manifest_bp
from prune_promotion import bp as prune_promotion_bp
from audit_summary import bp as audit_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(promo_apply_bp)
app.register_blueprint(rotate_index_bp)
app.register_blueprint(merge_config_bp)
app.register_blueprint(summarize_schedule_bp)
app.register_blueprint(audit_record_bp)
app.register_blueprint(render_manifest_bp)
app.register_blueprint(prune_promotion_bp)
app.register_blueprint(audit_summary_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
