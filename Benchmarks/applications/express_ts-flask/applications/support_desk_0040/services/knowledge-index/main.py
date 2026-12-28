import os
from flask import Flask

from knowledge_search import bp as knowledge_search_bp
from compact_survey import bp as compact_survey_bp
from merge_summary import bp as merge_summary_bp
from load_window import bp as load_window_bp
from load_report import bp as load_report_bp
from export_report import bp as export_report_bp
from publish_config import bp as publish_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(knowledge_search_bp)
app.register_blueprint(compact_survey_bp)
app.register_blueprint(merge_summary_bp)
app.register_blueprint(load_window_bp)
app.register_blueprint(load_report_bp)
app.register_blueprint(export_report_bp)
app.register_blueprint(publish_config_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
