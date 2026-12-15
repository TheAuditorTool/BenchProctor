import os
from flask import Flask

from mfa_verify import bp as mfa_verify_bp
from audit_ledger import bp as audit_ledger_bp
from summarize_batch import bp as summarize_batch_bp
from reconcile_policy import bp as reconcile_policy_bp
from collect_checkpoint import bp as collect_checkpoint_bp
from archive_token import bp as archive_token_bp
from merge_record import bp as merge_record_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


for blueprint in (mfa_verify_bp, audit_ledger_bp, summarize_batch_bp, reconcile_policy_bp, collect_checkpoint_bp, archive_token_bp, merge_record_bp,):
    app.register_blueprint(blueprint)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
