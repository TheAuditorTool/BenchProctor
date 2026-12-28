# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("finalize_warehouses", __name__)


@bp.post("/warehouses/finalize")
def finalize_warehouses():
    posting = (request.headers.getlist('X-Tag') or [''])[0]
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('locale=' + str(requested),))
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(posting))
    return jsonify({"result": "success"})
