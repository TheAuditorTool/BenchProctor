# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import jsonschema


logging.basicConfig(level=logging.INFO)

bp = Blueprint("assign_timesheets", __name__)


@bp.post("/timesheets/assign")
def assign_timesheets():
    requested = request.args.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    tile = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    data = ','.join(map(str.strip, str(tile).split(',')))
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success", "expand": requested})
