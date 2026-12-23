import os
from flask import Flask

from shipment_quote import bp as shipment_quote_bp
from resolve_digest import bp as resolve_digest_bp
from format_label import bp as format_label_bp
from enrich_carrier import bp as enrich_carrier_bp
from audit_digest import bp as audit_digest_bp
from compact_summary import bp as compact_summary_bp
from annotate_roster import bp as annotate_roster_bp
from enrich_config import bp as enrich_config_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (shipment_quote_bp, resolve_digest_bp, format_label_bp, enrich_carrier_bp, audit_digest_bp, compact_summary_bp, annotate_roster_bp, enrich_config_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
