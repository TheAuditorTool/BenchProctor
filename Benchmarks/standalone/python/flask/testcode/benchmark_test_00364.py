# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("duplicate_pickups", __name__)


@bp.post("/duplicate", endpoint="pickups_duplicate")
def duplicate_pickups():
    record = (request.headers.getlist('X-Tag') or [''])[0]
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', record)
    return jsonify({"result": "success"})
