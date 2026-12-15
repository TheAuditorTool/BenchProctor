# SPDX-License-Identifier: Apache-2.0
import json
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("update_parcels", __name__)


@bp.post("/parcels/update")
def update_parcels():
    host_value = request.headers.get('Host', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    form = FormData(payload=host_value)
    data = form.payload
    settings = json.loads(str(data))
    if settings is None:
        return jsonify({'error': 'no settings'}), 400
    tier = settings.get('plan', 'basic')
    return jsonify({'plan': str(tier)}), 200
