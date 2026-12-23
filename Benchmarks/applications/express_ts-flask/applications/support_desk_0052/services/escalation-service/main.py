import os
from flask import Flask

from escalation_raise import bp as escalation_raise_bp
from rotate_index import bp as rotate_index_bp
from collect_header import bp as collect_header_bp
from prune_macro import bp as prune_macro_bp
from normalize_escalation import bp as normalize_escalation_bp
from build_macro import bp as build_macro_bp
from annotate_bundle import bp as annotate_bundle_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(escalation_raise_bp)
app.register_blueprint(rotate_index_bp)
app.register_blueprint(collect_header_bp)
app.register_blueprint(prune_macro_bp)
app.register_blueprint(normalize_escalation_bp)
app.register_blueprint(build_macro_bp)
app.register_blueprint(annotate_bundle_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
