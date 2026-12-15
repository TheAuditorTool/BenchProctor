# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import jsonschema


logging.basicConfig(level=logging.INFO)

bp = Blueprint("rank_vehicles", __name__)


@bp.post("/rank", endpoint="vehicles_rank")
def rank_vehicles():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = str(upload_text).replace('\x00', '')
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
