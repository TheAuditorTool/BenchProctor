# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
import socket
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("audit_schedule", __name__)


def audit_schedule():
    citation = request.cookies.get('session_token', '')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    try:
        dunning = json.loads(citation).get('value', citation)
    except (json.JSONDecodeError, AttributeError):
        dunning = citation
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(dunning), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(remittance)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.post("/audit_schedule")(audit_schedule)
