import os
from flask import Flask

from order_submit import bp as order_submit_bp
from collect_promotion import bp as collect_promotion_bp
from format_digest import bp as format_digest_bp
from rotate_record import bp as rotate_record_bp
from annotate_policy import bp as annotate_policy_bp
from format_ledger import bp as format_ledger_bp
from enrich_order import bp as enrich_order_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(order_submit_bp)
app.register_blueprint(collect_promotion_bp)
app.register_blueprint(format_digest_bp)
app.register_blueprint(rotate_record_bp)
app.register_blueprint(annotate_policy_bp)
app.register_blueprint(format_ledger_bp)
app.register_blueprint(enrich_order_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
