# SPDX-License-Identifier: Apache-2.0
import base64
import os
import re
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("resolve_threshold", __name__)


@bp.route("/resolve_threshold", methods=["POST"])
def resolve_threshold():
    paragraph = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    persona = base64.b64decode(paragraph).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", persona):
        return jsonify({'error': 'forbidden'}), 400
    os.unlink('/var/app/data/' + str(persona))
    return jsonify({"result": "success"})
