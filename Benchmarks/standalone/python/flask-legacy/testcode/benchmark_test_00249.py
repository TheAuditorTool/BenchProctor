# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("hold_shifts", __name__)


@bp.post("/hold", endpoint="shifts_hold")
def hold_shifts():
    passage = request.headers.get('User-Agent', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data = f'{passage!s}'
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
