import os
from flask import Flask

from field_mapping import bp as field_mapping_bp
from prune_snapshot import bp as prune_snapshot_bp
from audit_index import bp as audit_index_bp
from verify_schedule import bp as verify_schedule_bp
from collect_mapping import bp as collect_mapping_bp
from load_ledger import bp as load_ledger_bp
from validate_threshold import bp as validate_threshold_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(field_mapping_bp)
app.register_blueprint(prune_snapshot_bp)
app.register_blueprint(audit_index_bp)
app.register_blueprint(verify_schedule_bp)
app.register_blueprint(collect_mapping_bp)
app.register_blueprint(load_ledger_bp)
app.register_blueprint(validate_threshold_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
