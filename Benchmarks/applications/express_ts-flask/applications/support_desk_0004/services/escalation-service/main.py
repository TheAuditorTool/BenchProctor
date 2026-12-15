import os
from flask import Flask

from escalation_raise import bp as escalation_raise_bp
from enrich_macro import bp as enrich_macro_bp
from load_batch import bp as load_batch_bp
from annotate_survey import bp as annotate_survey_bp
from compact_escalation import bp as compact_escalation_bp
from archive_receipt import bp as archive_receipt_bp
from verify_summary import bp as verify_summary_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (escalation_raise_bp, enrich_macro_bp, load_batch_bp, annotate_survey_bp, compact_escalation_bp, archive_receipt_bp, verify_summary_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
