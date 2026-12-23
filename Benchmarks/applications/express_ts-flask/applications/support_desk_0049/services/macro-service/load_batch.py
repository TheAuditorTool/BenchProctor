# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
import io
import jsonschema


bp = Blueprint("load_batch", __name__)


def load_batch():
    passage = request.headers.get('Origin', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(passage))
    inquiry = buffer.getvalue()
    inquiry = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    requests.get(str(inquiry), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/load_batch", view_func=load_batch, methods=["POST"])
