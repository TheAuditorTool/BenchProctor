import os
from flask import Flask

from carrier_dispatch import bp as carrier_dispatch_bp
from annotate_config import bp as annotate_config_bp
from summarize_bundle import bp as summarize_bundle_bp
from archive_digest import bp as archive_digest_bp
from render_carrier import bp as render_carrier_bp
from load_roster import bp as load_roster_bp
from summarize_receipt import bp as summarize_receipt_bp
from prune_config import bp as prune_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(carrier_dispatch_bp)
app.register_blueprint(annotate_config_bp)
app.register_blueprint(summarize_bundle_bp)
app.register_blueprint(archive_digest_bp)
app.register_blueprint(render_carrier_bp)
app.register_blueprint(load_roster_bp)
app.register_blueprint(summarize_receipt_bp)
app.register_blueprint(prune_config_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
