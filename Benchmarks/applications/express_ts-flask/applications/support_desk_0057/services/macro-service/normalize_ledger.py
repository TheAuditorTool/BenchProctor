# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


bp = Blueprint("normalize_ledger", __name__)


@bp.route("/normalize_ledger", methods=["POST"])
def normalize_ledger():
    note = request.form.get('multipart_field', '')
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    grievance = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
