import os
from flask import Flask

from audit_append import bp as audit_append_bp
from reconcile_config import bp as reconcile_config_bp
from load_manifest import bp as load_manifest_bp
from prune_manifest import bp as prune_manifest_bp
from collect_header import bp as collect_header_bp
from fetch_record import bp as fetch_record_bp
from archive_secret import bp as archive_secret_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(audit_append_bp)
app.register_blueprint(reconcile_config_bp)
app.register_blueprint(load_manifest_bp)
app.register_blueprint(prune_manifest_bp)
app.register_blueprint(collect_header_bp)
app.register_blueprint(fetch_record_bp)
app.register_blueprint(archive_secret_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
