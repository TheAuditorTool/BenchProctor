# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import jsonschema


bp = Blueprint("publish_report", __name__)


def publish_report():
    passage = request.form.get('multipart_field', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    strip_value = lambda v: v.strip()
    persona = strip_value(passage)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    persona = destinations.get(str(persona), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(persona)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.add_url_rule("/publish_report", view_func=publish_report, methods=["POST"])
