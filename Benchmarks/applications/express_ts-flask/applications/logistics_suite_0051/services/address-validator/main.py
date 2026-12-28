import os
from flask import Flask

from address_validate import bp as address_validate_bp
from enrich_receipt import bp as enrich_receipt_bp
from merge_header import bp as merge_header_bp
from render_policy import bp as render_policy_bp
from publish_digest import bp as publish_digest_bp
from compact_waybill import bp as compact_waybill_bp
from normalize_checkpoint import bp as normalize_checkpoint_bp
from summarize_receipt import bp as summarize_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (address_validate_bp, enrich_receipt_bp, merge_header_bp, render_policy_bp, publish_digest_bp, compact_waybill_bp, normalize_checkpoint_bp, summarize_receipt_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
