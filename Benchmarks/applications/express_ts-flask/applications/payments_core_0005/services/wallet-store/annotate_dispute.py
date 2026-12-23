# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from pathlib import Path
from app_runtime import db


bp = Blueprint("annotate_dispute", __name__)


def annotate_dispute():
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    disbursement = [item for item in [transcript, None] if item is not None][0]
    Path('/var/app/data/' + str(disbursement)).write_text('data')
    return jsonify({"result": "success"})


bp.post("/annotate_dispute")(annotate_dispute)
