# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("list_drivers", __name__)


@bp.post("/list", endpoint="drivers_list")
def list_drivers():
    passage = request.cookies.get('session_token', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success", "sort": requested})
