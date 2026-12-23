# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


bp = Blueprint("pin_visits", __name__)


@bp.post("/visits/pin")
def pin_visits():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    segment = []
    for tile_slip in str(raw_body).split(','):
        segment.append(tile_slip.strip())
    data = ','.join(segment)
    requested = request.args.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        session['archived'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
