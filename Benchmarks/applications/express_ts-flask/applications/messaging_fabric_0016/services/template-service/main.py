import os
from flask import Flask

from template_compose import bp as template_compose_bp
from format_delivery import bp as format_delivery_bp
from reconcile_delivery import bp as reconcile_delivery_bp
from reconcile_header import bp as reconcile_header_bp
from prune_receipt import bp as prune_receipt_bp
from validate_batch import bp as validate_batch_bp
from verify_index import bp as verify_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (template_compose_bp, format_delivery_bp, reconcile_delivery_bp, reconcile_header_bp, prune_receipt_bp, validate_batch_bp, verify_index_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
