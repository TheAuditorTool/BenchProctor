import os
from flask import Flask

from ticket_create import bp as ticket_create_bp
from render_receipt import bp as render_receipt_bp
from prune_record import bp as prune_record_bp
from audit_macro import bp as audit_macro_bp
from verify_ticket import bp as verify_ticket_bp
from reconcile_record import bp as reconcile_record_bp
from build_macro import bp as build_macro_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (ticket_create_bp, render_receipt_bp, prune_record_bp, audit_macro_bp, verify_ticket_bp, reconcile_record_bp, build_macro_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
