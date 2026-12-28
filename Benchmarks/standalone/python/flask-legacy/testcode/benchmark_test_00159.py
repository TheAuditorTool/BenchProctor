# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reschedule_branches", __name__)


@bp.post("/branches/reschedule")
def reschedule_branches():
    summary = (request.get_json(silent=True) or {}).get('payload', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    data = ' '.join(str(summary).split())
    profile = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
