# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("reserve_tickets", __name__)


@bp.post("/tickets/reserve")
def reserve_tickets():
    referer_value = request.headers.get('Referer', '')
    match {'value': referer_value}:
        case {'value': data}:
            pass
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is not None:
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
    else:
        return jsonify({'error': 'not an email address'}), 400
    return jsonify({"result": "success"})
