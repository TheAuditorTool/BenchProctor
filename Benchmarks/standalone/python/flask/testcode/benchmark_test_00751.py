# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import jsonschema


logging.basicConfig(level=logging.INFO)

bp = Blueprint("reconcile_bids", __name__)


@bp.post("/reconcile", endpoint="bids_reconcile")
def reconcile_bids():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = str(raw_body).replace('\x00', '')
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
