import os
from flask import Flask

from shipment_quote import bp as shipment_quote_bp
from compact_roster import bp as compact_roster_bp
from export_checkpoint import bp as export_checkpoint_bp
from normalize_checkpoint import bp as normalize_checkpoint_bp
from fetch_manifest import bp as fetch_manifest_bp
from render_index import bp as render_index_bp
from collect_bundle import bp as collect_bundle_bp
from collect_carrier import bp as collect_carrier_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(shipment_quote_bp)
    app.register_blueprint(compact_roster_bp)
    app.register_blueprint(export_checkpoint_bp)
    app.register_blueprint(normalize_checkpoint_bp)
    app.register_blueprint(fetch_manifest_bp)
    app.register_blueprint(render_index_bp)
    app.register_blueprint(collect_bundle_bp)
    app.register_blueprint(collect_carrier_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
