import os
from flask import Flask

from cart_update import bp as cart_update_bp
from collect_snapshot import bp as collect_snapshot_bp
from rotate_index import bp as rotate_index_bp
from normalize_config import bp as normalize_config_bp
from merge_summary import bp as merge_summary_bp
from annotate_manifest import bp as annotate_manifest_bp
from fetch_config import bp as fetch_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(cart_update_bp)
app.register_blueprint(collect_snapshot_bp)
app.register_blueprint(rotate_index_bp)
app.register_blueprint(normalize_config_bp)
app.register_blueprint(merge_summary_bp)
app.register_blueprint(annotate_manifest_bp)
app.register_blueprint(fetch_config_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
