import os
from flask import Flask

from ledger_post import bp as ledger_post_bp
from render_header import bp as render_header_bp
from export_ledger import bp as export_ledger_bp
from verify_digest import bp as verify_digest_bp
from summarize_checkpoint import bp as summarize_checkpoint_bp
from annotate_receipt import bp as annotate_receipt_bp
from collect_batch import bp as collect_batch_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (ledger_post_bp, render_header_bp, export_ledger_bp, verify_digest_bp, summarize_checkpoint_bp, annotate_receipt_bp, collect_batch_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
