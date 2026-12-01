import os
from flask import Flask

from reservation_hold import bp as reservation_hold_bp
from enrich_header import bp as enrich_header_bp
from collect_supplier import bp as collect_supplier_bp
from fetch_stock import bp as fetch_stock_bp
from collect_roster import bp as collect_roster_bp
from format_digest import bp as format_digest_bp
from archive_manifest import bp as archive_manifest_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(reservation_hold_bp)
app.register_blueprint(enrich_header_bp)
app.register_blueprint(collect_supplier_bp)
app.register_blueprint(fetch_stock_bp)
app.register_blueprint(collect_roster_bp)
app.register_blueprint(format_digest_bp)
app.register_blueprint(archive_manifest_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
