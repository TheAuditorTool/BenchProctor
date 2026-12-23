import os
from flask import Flask

from presence_track import bp as presence_track_bp
from fetch_workspace import bp as fetch_workspace_bp
from collect_ledger import bp as collect_ledger_bp
from fetch_batch import bp as fetch_batch_bp
from collect_index import bp as collect_index_bp
from load_roster import bp as load_roster_bp
from compact_roster import bp as compact_roster_bp

app = Flask(__name__)
app.secret_key = os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex()


@app.get("/health")
def health():
    return {"status": "ok"}


app.register_blueprint(presence_track_bp)
app.register_blueprint(fetch_workspace_bp)
app.register_blueprint(collect_ledger_bp)
app.register_blueprint(fetch_batch_bp)
app.register_blueprint(collect_index_bp)
app.register_blueprint(load_roster_bp)
app.register_blueprint(compact_roster_bp)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
