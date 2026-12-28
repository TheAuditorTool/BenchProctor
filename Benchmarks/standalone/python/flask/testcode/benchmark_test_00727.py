# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import socket
import urllib.parse
import jsonschema


def pause_addresses():
    row = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(row)
    sentence_record = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    sentence_record.close()
    return jsonify({"result": "success"})
