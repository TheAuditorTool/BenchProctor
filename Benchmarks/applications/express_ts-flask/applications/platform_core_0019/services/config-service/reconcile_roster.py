# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from pathlib import Path
from app_runtime import db


bp = Blueprint("reconcile_roster", __name__)


@bp.route("/reconcile_roster", methods=["POST"])
def reconcile_roster():
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')
    persona = ' '.join(str(passage).split())
    Path('/var/app/data/' + str(persona)).write_text('data')
    return jsonify({"result": "success"})
