# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("submit_registrations", __name__)


@bp.post("/registrations/submit")
def submit_registrations():
    referer_value = request.headers.get('Referer', '')
    match {'value': referer_value}:
        case {'value': data}:
            pass
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
