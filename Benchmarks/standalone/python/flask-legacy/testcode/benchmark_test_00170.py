# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("reschedule_addresses", __name__)


@bp.post("/addresses/reschedule")
def reschedule_addresses():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    note = request.form.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = '%s' % str(note)
    os.system('echo ' + str(data))
    return jsonify({"result": "success", "sort": requested})
