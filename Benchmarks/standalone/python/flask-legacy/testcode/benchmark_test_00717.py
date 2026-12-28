# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("unlock_listings", __name__)


@bp.post("/listings/unlock")
def unlock_listings():
    sample = request.cookies.get('session_token', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    parts = []
    for token in str(sample).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success", "sort": requested})
