# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("tally_agreements", __name__)


@bp.post("/agreements/tally")
def tally_agreements():
    title = request.files['upload'].filename
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    field_entry = {'value': title}
    data = field_entry.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
