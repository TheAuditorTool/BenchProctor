# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse


bp = Blueprint("audit_manifest", __name__)


@bp.post("/audit_manifest")
def audit_manifest():
    headline = request.headers.get('X-Custom-Header', '')
    disbursement = f'{headline!s}'
    ledger = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(disbursement), '')
    requests.post(str(ledger), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
