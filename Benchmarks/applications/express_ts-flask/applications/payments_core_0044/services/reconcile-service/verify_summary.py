# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("verify_summary", __name__)


@bp.post("/verify_summary")
def verify_summary():
    heading = request.get_data(as_text=True)
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    if heading:
        ledger = heading
    else:
        ledger = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    disbursement = destinations.get(str(ledger), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(disbursement)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
