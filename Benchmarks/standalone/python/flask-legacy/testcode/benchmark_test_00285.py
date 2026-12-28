# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema
from pathlib import Path


bp = Blueprint("show_allocations", __name__)


@bp.post("/allocations/show")
def show_allocations():
    tile = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    data = '{}'.format(tile)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    Path('/var/app/data/' + str(data)).write_text('data')
    return jsonify({"result": "success"})
