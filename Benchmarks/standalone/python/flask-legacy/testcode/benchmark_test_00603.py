# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("close_programs", __name__)


@bp.post("/programs/close")
def close_programs():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    raw_body = 'true' if str(raw_body).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (raw_body,))
    return jsonify({"result": "success"})
