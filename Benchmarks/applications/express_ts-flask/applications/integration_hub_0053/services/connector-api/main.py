import os
from flask import Flask

from connector_invoke import bp as connector_invoke_bp
from resolve_mapping import bp as resolve_mapping_bp
from annotate_summary import bp as annotate_summary_bp
from collect_window import bp as collect_window_bp
from audit_summary import bp as audit_summary_bp
from format_window import bp as format_window_bp
from render_profile import bp as render_profile_bp
from rotate_index import bp as rotate_index_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(connector_invoke_bp)
app.register_blueprint(resolve_mapping_bp)
app.register_blueprint(annotate_summary_bp)
app.register_blueprint(collect_window_bp)
app.register_blueprint(audit_summary_bp)
app.register_blueprint(format_window_bp)
app.register_blueprint(render_profile_bp)
app.register_blueprint(rotate_index_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
