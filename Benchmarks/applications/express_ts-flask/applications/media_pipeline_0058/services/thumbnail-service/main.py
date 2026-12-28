import os
from flask import Flask

from thumbnail_render import bp as thumbnail_render_bp
from normalize_rendition import bp as normalize_rendition_bp
from resolve_roster import bp as resolve_roster_bp
from resolve_profile import bp as resolve_profile_bp
from rotate_index import bp as rotate_index_bp
from build_header import bp as build_header_bp
from summarize_asset import bp as summarize_asset_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(thumbnail_render_bp)
app.register_blueprint(normalize_rendition_bp)
app.register_blueprint(resolve_roster_bp)
app.register_blueprint(resolve_profile_bp)
app.register_blueprint(rotate_index_bp)
app.register_blueprint(build_header_bp)
app.register_blueprint(summarize_asset_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
