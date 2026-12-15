# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("approve_proposals", __name__)


@bp.post("/proposals/approve")
def approve_proposals():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    data = ','.join(map(str.strip, str(multipart_value).split(',')))
    try:
        _bounded = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    processed = _bounded
    requested = int(processed)
    allocated = min(requested + 1, 2147483647)
    return jsonify({'allocated': allocated}), 200
