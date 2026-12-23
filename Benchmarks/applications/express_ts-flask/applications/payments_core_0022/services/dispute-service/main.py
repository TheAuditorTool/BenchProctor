import os
from flask import Flask

from dispute_open import bp as dispute_open_bp
from prune_record import bp as prune_record_bp
from render_batch import bp as render_batch_bp
from annotate_mandate import bp as annotate_mandate_bp
from render_payout import bp as render_payout_bp
from rotate_manifest import bp as rotate_manifest_bp
from collect_record import bp as collect_record_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(dispute_open_bp)
    app.register_blueprint(prune_record_bp)
    app.register_blueprint(render_batch_bp)
    app.register_blueprint(annotate_mandate_bp)
    app.register_blueprint(render_payout_bp)
    app.register_blueprint(rotate_manifest_bp)
    app.register_blueprint(collect_record_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
