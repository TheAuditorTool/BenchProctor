# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import json
import jsonschema


logging.basicConfig(level=logging.INFO)

bp = Blueprint("tally_articles", __name__)


@bp.post("/articles/tally")
def tally_articles():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    try:
        data = json.loads(upload_text).get('value', upload_text)
    except (json.JSONDecodeError, AttributeError):
        data = upload_text
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
