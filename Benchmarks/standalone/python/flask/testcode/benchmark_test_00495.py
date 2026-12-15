# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("pause_leads", __name__)


@bp.post("/pause", endpoint="leads_pause")
def pause_leads():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
    data = json_value if json_value else 'default'
    session.update({'data': str(data)})
    return jsonify({"result": "success"})
