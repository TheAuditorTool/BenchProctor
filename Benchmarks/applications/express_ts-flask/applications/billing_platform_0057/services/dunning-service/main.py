import os
from flask import Flask

from dunning_notice import bp as dunning_notice_bp
from audit_index import bp as audit_index_bp
from merge_ledger import bp as merge_ledger_bp
from format_record import bp as format_record_bp
from verify_window import bp as verify_window_bp
from verify_charge import bp as verify_charge_bp
from resolve_roster import bp as resolve_roster_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(dunning_notice_bp)
app.register_blueprint(audit_index_bp)
app.register_blueprint(merge_ledger_bp)
app.register_blueprint(format_record_bp)
app.register_blueprint(verify_window_bp)
app.register_blueprint(verify_charge_bp)
app.register_blueprint(resolve_roster_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
