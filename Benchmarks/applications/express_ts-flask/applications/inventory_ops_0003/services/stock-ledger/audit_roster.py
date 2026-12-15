# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import jsonschema


bp = Blueprint("audit_roster", __name__)


def audit_roster():
    notice = request.form.get('multipart_field', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    kind = 'json' if str(notice).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            restock = str(notice).strip()
        case _:
            restock = str(notice)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(restock), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(backorder)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.post("/audit_roster")(audit_roster)
