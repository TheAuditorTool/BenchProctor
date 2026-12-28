# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("prioritize_tickets", __name__)


@bp.post("/prioritize", endpoint="tickets_prioritize")
def prioritize_tickets():
    xml_value = request.get_data(as_text=True)
    data = '{}'.format(xml_value)
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
