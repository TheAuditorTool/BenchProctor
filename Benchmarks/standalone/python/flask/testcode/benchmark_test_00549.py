# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("resume_events", __name__)


@bp.post("/resume", endpoint="events_resume")
def resume_events():
    field = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    data = '%s' % (field,)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
