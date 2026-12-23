import os
from flask import Flask

from bounce_record import bp as bounce_record_bp
from load_receipt import bp as load_receipt_bp
from enrich_delivery import bp as enrich_delivery_bp
from build_bundle import bp as build_bundle_bp
from verify_digest import bp as verify_digest_bp
from summarize_digest import bp as summarize_digest_bp
from compact_profile import bp as compact_profile_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(bounce_record_bp)
    app.register_blueprint(load_receipt_bp)
    app.register_blueprint(enrich_delivery_bp)
    app.register_blueprint(build_bundle_bp)
    app.register_blueprint(verify_digest_bp)
    app.register_blueprint(summarize_digest_bp)
    app.register_blueprint(compact_profile_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
