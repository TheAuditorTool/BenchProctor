import os
from flask import Blueprint, Flask

from template_compose import bp as template_compose_bp
from merge_subscription import bp as merge_subscription_bp
from merge_message import bp as merge_message_bp
from merge_record import bp as merge_record_bp
from reconcile_delivery import bp as reconcile_delivery_bp
from rotate_ledger import bp as rotate_ledger_bp
from publish_batch import bp as publish_batch_bp
from collect_checkpoint import bp as collect_checkpoint_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


api = Blueprint("api", __name__)
api.register_blueprint(template_compose_bp)
api.register_blueprint(merge_subscription_bp)
api.register_blueprint(merge_message_bp)
api.register_blueprint(merge_record_bp)
api.register_blueprint(reconcile_delivery_bp)
api.register_blueprint(rotate_ledger_bp)
api.register_blueprint(publish_batch_bp)
api.register_blueprint(collect_checkpoint_bp)
app.register_blueprint(api)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
