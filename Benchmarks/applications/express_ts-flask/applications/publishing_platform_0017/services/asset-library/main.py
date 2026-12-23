import os
from flask import Flask

from asset_attach import bp as asset_attach_bp
from load_record import bp as load_record_bp
from compact_config import bp as compact_config_bp
from archive_syndication import bp as archive_syndication_bp
from publish_record import bp as publish_record_bp
from summarize_article import bp as summarize_article_bp
from format_digest import bp as format_digest_bp
from export_config import bp as export_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(asset_attach_bp)
app.register_blueprint(load_record_bp)
app.register_blueprint(compact_config_bp)
app.register_blueprint(archive_syndication_bp)
app.register_blueprint(publish_record_bp)
app.register_blueprint(summarize_article_bp)
app.register_blueprint(format_digest_bp)
app.register_blueprint(export_config_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
