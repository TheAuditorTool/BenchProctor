# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("plan_patients", __name__)


@bp.post("/plan", endpoint="patients_plan")
def plan_patients():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    match {'value': cookie_value}:
        case {'value': data}:
            pass
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1) if match else ''
    return jsonify({'domain': domain}), 200
