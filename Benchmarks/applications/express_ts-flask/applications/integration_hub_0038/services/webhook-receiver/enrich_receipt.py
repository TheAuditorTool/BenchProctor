# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, jsonify
import re
from app_runtime import db_conn


bp = Blueprint("enrich_receipt", __name__)


@bp.route("/enrich_receipt", methods=["POST"])
def enrich_receipt():
    with open('/tmp/data', 'r') as fh:
        passage = fh.read()
    handshake = base64.b64decode(passage).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return jsonify({'error': 'forbidden'}), 400
    caption = handshake
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(caption))
    return jsonify({"result": "success"})
