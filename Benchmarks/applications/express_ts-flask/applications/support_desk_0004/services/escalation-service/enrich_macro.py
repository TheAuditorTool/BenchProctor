# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
import json
from marshmallow import Schema, fields


bp = Blueprint("enrich_macro", __name__)


def enrich_macro():
    passage = request.get_data(as_text=True)
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    try:
        grievance = json.loads(passage).get('value', passage)
    except (json.JSONDecodeError, AttributeError):
        grievance = passage
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(grievance)).hostname, 80))
    return jsonify({"result": "success"})


bp.post("/enrich_macro")(enrich_macro)
