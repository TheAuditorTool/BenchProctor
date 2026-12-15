import os
from flask import Flask

from webhook_accept import bp as webhook_accept_bp
from render_mapping import bp as render_mapping_bp
from audit_window import bp as audit_window_bp
from annotate_schedule import bp as annotate_schedule_bp
from collect_mapping import bp as collect_mapping_bp
from fetch_bundle import bp as fetch_bundle_bp
from enrich_receipt import bp as enrich_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(webhook_accept_bp)
app.register_blueprint(render_mapping_bp)
app.register_blueprint(audit_window_bp)
app.register_blueprint(annotate_schedule_bp)
app.register_blueprint(collect_mapping_bp)
app.register_blueprint(fetch_bundle_bp)
app.register_blueprint(enrich_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
