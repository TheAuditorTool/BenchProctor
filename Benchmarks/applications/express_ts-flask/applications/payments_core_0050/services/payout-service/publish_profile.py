# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from pathlib import Path
from app_runtime import db


bp = Blueprint("publish_profile", __name__)


def publish_profile():
    wording = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    def normalize(value):
        return value.strip()
    ledger = normalize(wording)
    Path('/var/app/data/' + str(ledger)).write_text('data')
    return jsonify({"result": "success"})


bp.add_url_rule("/publish_profile", view_func=publish_profile, methods=["POST"])
