import os
from flask import Flask

from template_compose import bp as template_compose_bp
from render_receipt import bp as render_receipt_bp
from normalize_receipt import bp as normalize_receipt_bp
from archive_bundle import bp as archive_bundle_bp
from summarize_batch import bp as summarize_batch_bp
from build_bundle import bp as build_bundle_bp
from enrich_delivery import bp as enrich_delivery_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(template_compose_bp)
app.register_blueprint(render_receipt_bp)
app.register_blueprint(normalize_receipt_bp)
app.register_blueprint(archive_bundle_bp)
app.register_blueprint(summarize_batch_bp)
app.register_blueprint(build_bundle_bp)
app.register_blueprint(enrich_delivery_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
