import os
from flask import Flask

from ledger_post import bp as ledger_post_bp
from collect_threshold import bp as collect_threshold_bp
from archive_digest import bp as archive_digest_bp
from export_record import bp as export_record_bp
from summarize_index import bp as summarize_index_bp
from merge_dunning import bp as merge_dunning_bp
from render_invoice import bp as render_invoice_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (ledger_post_bp, collect_threshold_bp, archive_digest_bp, export_record_bp, summarize_index_bp, merge_dunning_bp, render_invoice_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
