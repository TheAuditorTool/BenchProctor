# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("normalize_escalation", __name__)


@bp.route("/normalize_escalation", methods=["POST"])
def normalize_escalation():
    blurb = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    entries = {'value': blurb}
    inquiry = entries.get('value', '')
    base = Path('/var/app/data').resolve()
    grievance = (base / inquiry).resolve()
    if base not in grievance.parents:
        return jsonify({'error': 'forbidden'}), 403
    Path(grievance).write_text('data')
    return jsonify({"result": "success"})
