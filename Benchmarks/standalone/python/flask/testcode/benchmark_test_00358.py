# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("hold_estimates", __name__)


@bp.post("/estimates/hold")
def hold_estimates():
    tile = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    try:
        data = json.loads(tile).get('value', tile)
    except (json.JSONDecodeError, AttributeError):
        data = tile
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
