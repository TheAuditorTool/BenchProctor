# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("audit_dispute", __name__)


def audit_dispute():
    transcript = request.files['upload'].read().decode('utf-8', 'ignore')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': transcript}
    ledger = options['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    ledger = destinations.get(str(ledger), 'https://status.pycdn.io/health')
    httpx.request('GET', str(ledger), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/audit_dispute")(audit_dispute)
