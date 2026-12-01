# SPDX-License-Identifier: Apache-2.0
import json
import re
from flask import Blueprint, jsonify
from pathlib import Path
from app_runtime import db


bp = Blueprint("compact_label", __name__)


@bp.route("/compact_label", methods=["POST"])
def compact_label():
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')
    parcel = json.loads(heading).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", parcel):
        return jsonify({'error': 'forbidden'}), 400
    consignment = parcel
    Path('/var/app/data/' + str(consignment)).write_text('data')
    return jsonify({"result": "success"})
