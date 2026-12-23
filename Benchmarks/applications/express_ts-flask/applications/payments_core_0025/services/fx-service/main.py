import os
from flask import Flask

from fx_convert import bp as fx_convert_bp
from annotate_summary import bp as annotate_summary_bp
from publish_record import bp as publish_record_bp
from format_index import bp as format_index_bp
from summarize_policy import bp as summarize_policy_bp
from compact_batch import bp as compact_batch_bp
from build_wallet import bp as build_wallet_bp
from resolve_digest import bp as resolve_digest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (fx_convert_bp, annotate_summary_bp, publish_record_bp, format_index_bp, summarize_policy_bp, compact_batch_bp, build_wallet_bp, resolve_digest_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
