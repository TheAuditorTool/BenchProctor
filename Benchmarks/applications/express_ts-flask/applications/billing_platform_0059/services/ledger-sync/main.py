import os
from flask import Flask

from ledger_post import bp as ledger_post_bp
from annotate_roster import bp as annotate_roster_bp
from prune_invoice import bp as prune_invoice_bp
from enrich_statement import bp as enrich_statement_bp
from prune_policy import bp as prune_policy_bp
from format_roster import bp as format_roster_bp
from reconcile_statement import bp as reconcile_statement_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(ledger_post_bp)
app.register_blueprint(annotate_roster_bp)
app.register_blueprint(prune_invoice_bp)
app.register_blueprint(enrich_statement_bp)
app.register_blueprint(prune_policy_bp)
app.register_blueprint(format_roster_bp)
app.register_blueprint(reconcile_statement_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
