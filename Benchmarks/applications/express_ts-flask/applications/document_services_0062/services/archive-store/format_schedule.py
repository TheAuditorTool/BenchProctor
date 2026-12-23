# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import jsonschema


bp = Blueprint("format_schedule", __name__)


@bp.post("/format_schedule")
def format_schedule():
    excerpt = request.form.get('multipart_field', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    s = socket.create_connection((urllib.parse.urlparse(str(excerpt)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
