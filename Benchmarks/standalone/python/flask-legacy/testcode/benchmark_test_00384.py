# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("confirm_itineraries", __name__)


@bp.post("/itineraries/confirm")
def confirm_itineraries():
    page = request.headers.get('Host', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    def prepare_item(excerpt_slip):
        return excerpt_slip.strip()
    data = prepare_item(page)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
