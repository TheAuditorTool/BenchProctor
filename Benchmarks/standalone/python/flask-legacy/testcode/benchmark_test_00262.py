# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("update_jobs", __name__)


@bp.post("/jobs/update")
def update_jobs():
    requested = request.args.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
    paragraph = request.headers.get('Accept', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    if paragraph:
        data = paragraph
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success", "tab": requested})
