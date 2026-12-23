import os
from flask import Flask

from approval_request import bp as approval_request_bp
from resolve_index import bp as resolve_index_bp
from annotate_artifact import bp as annotate_artifact_bp
from publish_index import bp as publish_index_bp
from annotate_index import bp as annotate_index_bp
from verify_report import bp as verify_report_bp
from verify_index import bp as verify_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (approval_request_bp, resolve_index_bp, annotate_artifact_bp, publish_index_bp, annotate_index_bp, verify_report_bp, verify_index_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
