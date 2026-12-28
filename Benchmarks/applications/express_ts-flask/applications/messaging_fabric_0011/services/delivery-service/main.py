import os
from flask import Flask

from delivery_dispatch import bp as delivery_dispatch_bp
from audit_digest import bp as audit_digest_bp
from compact_profile import bp as compact_profile_bp
from compact_record import bp as compact_record_bp
from annotate_message import bp as annotate_message_bp
from render_record import bp as render_record_bp
from compact_summary import bp as compact_summary_bp
from archive_schedule import bp as archive_schedule_bp

def health():
    return {"status": "ok"}


def create_app():
    app = Flask(__name__)
    app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()
    app.add_url_rule("/health", view_func=health)
    app.register_blueprint(delivery_dispatch_bp)
    app.register_blueprint(audit_digest_bp)
    app.register_blueprint(compact_profile_bp)
    app.register_blueprint(compact_record_bp)
    app.register_blueprint(annotate_message_bp)
    app.register_blueprint(render_record_bp)
    app.register_blueprint(compact_summary_bp)
    app.register_blueprint(archive_schedule_bp)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
