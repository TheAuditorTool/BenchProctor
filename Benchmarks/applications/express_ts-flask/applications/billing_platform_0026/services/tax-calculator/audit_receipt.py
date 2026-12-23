# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("audit_receipt", __name__)


def audit_receipt():
    subtitle = request.args.get('id', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    pending = list(str(subtitle).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    remittance = ','.join(collected)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    httpx.request('GET', str(remittance), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/audit_receipt")(audit_receipt)
