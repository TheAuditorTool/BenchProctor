import os
from flask import Blueprint, Flask

from customs_declare import bp as customs_declare_bp
from rotate_config import bp as rotate_config_bp
from build_index import bp as build_index_bp
from load_checkpoint import bp as load_checkpoint_bp
from collect_roster import bp as collect_roster_bp
from validate_ledger import bp as validate_ledger_bp
from enrich_header import bp as enrich_header_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(customs_declare_bp)
api.register_blueprint(rotate_config_bp)
api.register_blueprint(build_index_bp)
api.register_blueprint(load_checkpoint_bp)
api.register_blueprint(collect_roster_bp)
api.register_blueprint(validate_ledger_bp)
api.register_blueprint(enrich_header_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
