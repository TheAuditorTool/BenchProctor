# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("approve_ratings", __name__)


@bp.post("/ratings/approve")
def approve_ratings():
    part = request.authorization.username if request.authorization else ''
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    parts = []
    for token in str(part).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    requested = request.args.get('assignee', 'root')
    requested = subprocess.run(['id', '-u', '--', requested], capture_output=True, check=False).returncode == 0
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    os.system('echo ' + str(data))
    return jsonify({"result": "success", "assignee": requested})
