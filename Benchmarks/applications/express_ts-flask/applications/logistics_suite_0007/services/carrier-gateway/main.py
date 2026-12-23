import os
from flask import Flask

from carrier_dispatch import bp as carrier_dispatch_bp
from load_digest import bp as load_digest_bp
from audit_carrier import bp as audit_carrier_bp
from load_shipment import bp as load_shipment_bp
from build_threshold import bp as build_threshold_bp
from prune_carrier import bp as prune_carrier_bp
from publish_config import bp as publish_config_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(carrier_dispatch_bp)
    app.register_blueprint(load_digest_bp)
    app.register_blueprint(audit_carrier_bp)
    app.register_blueprint(load_shipment_bp)
    app.register_blueprint(build_threshold_bp)
    app.register_blueprint(prune_carrier_bp)
    app.register_blueprint(publish_config_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
