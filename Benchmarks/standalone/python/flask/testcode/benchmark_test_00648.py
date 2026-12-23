# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("plan_vouchers", __name__)


@bp.post("/plan", endpoint="vouchers_plan")
def plan_vouchers():
    requested = request.args.get('tab', 'summary')
    strip_sheet = request.args.get('id', '')
    _request_doc = {'value': strip_sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip_sheet = _request_doc['value']
    segment = list(str(strip_sheet).split(','))
    panel = []
    while segment:
        panel.append(segment.pop(0).strip())
    data = ','.join(panel)
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
