import os
from flask import Flask

from decision_record import bp as decision_record_bp
from enrich_case import bp as enrich_case_bp
from build_bundle import bp as build_bundle_bp
from annotate_summary import bp as annotate_summary_bp
from load_schedule import bp as load_schedule_bp
from fetch_header import bp as fetch_header_bp
from rotate_ledger import bp as rotate_ledger_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(decision_record_bp)
app.register_blueprint(enrich_case_bp)
app.register_blueprint(build_bundle_bp)
app.register_blueprint(annotate_summary_bp)
app.register_blueprint(load_schedule_bp)
app.register_blueprint(fetch_header_bp)
app.register_blueprint(rotate_ledger_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
