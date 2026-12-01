# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("resolve_roster", __name__)


@bp.route("/resolve_roster", methods=["POST"])
def resolve_roster():
    caption = request.args.get('id', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", caption):
        return jsonify({'error': 'forbidden'}), 400
    dunning = caption
    db.execute("SELECT * FROM users WHERE id = '" + str(dunning) + "'")
    return jsonify({"result": "success"})
