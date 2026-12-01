import os
from flask import Flask

from template_fill import bp as template_fill_bp
from enrich_redaction import bp as enrich_redaction_bp
from fetch_snapshot import bp as fetch_snapshot_bp
from summarize_roster import bp as summarize_roster_bp
from build_manifest import bp as build_manifest_bp
from reconcile_conversion import bp as reconcile_conversion_bp
from annotate_redaction import bp as annotate_redaction_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(template_fill_bp)
app.register_blueprint(enrich_redaction_bp)
app.register_blueprint(fetch_snapshot_bp)
app.register_blueprint(summarize_roster_bp)
app.register_blueprint(build_manifest_bp)
app.register_blueprint(reconcile_conversion_bp)
app.register_blueprint(annotate_redaction_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
