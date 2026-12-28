# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import jsonschema


logging.basicConfig(level=logging.INFO)

bp = Blueprint("hold_jobs", __name__)


@bp.post("/hold", endpoint="jobs_hold")
def hold_jobs():
    requested = request.args.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
    passage = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data = ','.join(map(str.strip, str(passage).split(',')))
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success", "ratio": requested})
