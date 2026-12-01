import os
from flask import Flask

from message_publish import bp as message_publish_bp
from render_profile import bp as render_profile_bp
from collect_profile import bp as collect_profile_bp
from merge_channel import bp as merge_channel_bp
from reconcile_window import bp as reconcile_window_bp
from validate_window import bp as validate_window_bp
from compact_receipt import bp as compact_receipt_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(message_publish_bp)
app.register_blueprint(render_profile_bp)
app.register_blueprint(collect_profile_bp)
app.register_blueprint(merge_channel_bp)
app.register_blueprint(reconcile_window_bp)
app.register_blueprint(validate_window_bp)
app.register_blueprint(compact_receipt_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
