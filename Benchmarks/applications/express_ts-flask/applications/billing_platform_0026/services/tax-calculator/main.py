import os
from flask import Flask

from tax_rate import bp as tax_rate_bp
from summarize_batch import bp as summarize_batch_bp
from annotate_batch import bp as annotate_batch_bp
from compact_index import bp as compact_index_bp
from resolve_config import bp as resolve_config_bp
from audit_receipt import bp as audit_receipt_bp
from compact_threshold import bp as compact_threshold_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (tax_rate_bp, summarize_batch_bp, annotate_batch_bp, compact_index_bp, resolve_config_bp, audit_receipt_bp, compact_threshold_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
