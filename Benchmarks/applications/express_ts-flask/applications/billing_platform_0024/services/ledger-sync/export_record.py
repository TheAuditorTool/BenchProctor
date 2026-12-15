# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import io
from marshmallow import Schema, fields


bp = Blueprint("export_record", __name__)


def export_record():
    quotation = request.get_data(as_text=True)
    quotation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quotation})['value']
    buffer = io.StringIO()
    buffer.write(str(quotation))
    remittance = buffer.getvalue()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    dunning = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(dunning), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/export_record")(export_record)
