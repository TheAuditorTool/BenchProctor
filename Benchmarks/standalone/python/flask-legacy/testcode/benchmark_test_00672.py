# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("transfer_purchases", __name__)


@bp.post("/purchases/transfer")
def transfer_purchases():
    clause = request.authorization.username if request.authorization else ''
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    parts = []
    for token in str(clause).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})
