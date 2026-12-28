import os
from flask import Flask

from document_edit import bp as document_edit_bp
from rotate_report import bp as rotate_report_bp
from audit_summary import bp as audit_summary_bp
from enrich_comment import bp as enrich_comment_bp
from collect_record import bp as collect_record_bp
from export_schedule import bp as export_schedule_bp
from summarize_batch import bp as summarize_batch_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(document_edit_bp)
app.register_blueprint(rotate_report_bp)
app.register_blueprint(audit_summary_bp)
app.register_blueprint(enrich_comment_bp)
app.register_blueprint(collect_record_bp)
app.register_blueprint(export_schedule_bp)
app.register_blueprint(summarize_batch_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
