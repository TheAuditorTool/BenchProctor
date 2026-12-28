import os
from flask import Flask

from convert_job import bp as convert_job_bp
from compact_signature import bp as compact_signature_bp
from normalize_header import bp as normalize_header_bp
from validate_signature import bp as validate_signature_bp
from format_snapshot import bp as format_snapshot_bp
from rotate_signature import bp as rotate_signature_bp
from format_ledger import bp as format_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (convert_job_bp, compact_signature_bp, normalize_header_bp, validate_signature_bp, format_snapshot_bp, rotate_signature_bp, format_ledger_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
