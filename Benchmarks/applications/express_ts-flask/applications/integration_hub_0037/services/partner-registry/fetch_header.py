# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
import jsonschema


bp = Blueprint("fetch_header", __name__)


def fetch_header():
    heading = request.form.get('multipart_field', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': heading}
    handshake = options['value']
    pickle.loads(base64.b64decode(handshake))
    return jsonify({"result": "success"})


bp.add_url_rule("/fetch_header", view_func=fetch_header, methods=["POST"])
