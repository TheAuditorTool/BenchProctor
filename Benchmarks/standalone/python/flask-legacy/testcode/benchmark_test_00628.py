# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("approve_venues", __name__)


@bp.post("/venues/approve")
def approve_venues():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    def values(item):
        yield item
    data = next(values(json_value))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
