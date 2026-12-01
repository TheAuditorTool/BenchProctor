import os
from flask import Flask

from carrier_dispatch import bp as carrier_dispatch_bp
from load_batch import bp as load_batch_bp
from enrich_profile import bp as enrich_profile_bp
from normalize_batch import bp as normalize_batch_bp
from collect_threshold import bp as collect_threshold_bp
from verify_checkpoint import bp as verify_checkpoint_bp
from annotate_checkpoint import bp as annotate_checkpoint_bp
from verify_schedule import bp as verify_schedule_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(carrier_dispatch_bp)
app.register_blueprint(load_batch_bp)
app.register_blueprint(enrich_profile_bp)
app.register_blueprint(normalize_batch_bp)
app.register_blueprint(collect_threshold_bp)
app.register_blueprint(verify_checkpoint_bp)
app.register_blueprint(annotate_checkpoint_bp)
app.register_blueprint(verify_schedule_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
