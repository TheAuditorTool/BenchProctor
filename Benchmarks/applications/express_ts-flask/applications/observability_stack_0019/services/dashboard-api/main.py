import os
from flask import Flask

from dashboard_query import bp as dashboard_query_bp
from summarize_roster import bp as summarize_roster_bp
from rotate_threshold import bp as rotate_threshold_bp
from load_receipt import bp as load_receipt_bp
from normalize_header import bp as normalize_header_bp
from resolve_digest import bp as resolve_digest_bp
from format_trace import bp as format_trace_bp
from prune_summary import bp as prune_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (dashboard_query_bp, summarize_roster_bp, rotate_threshold_bp, load_receipt_bp, normalize_header_bp, resolve_digest_bp, format_trace_bp, prune_summary_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
