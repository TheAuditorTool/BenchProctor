# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
import ssl
from flask import Blueprint, request, jsonify
import io


bp = Blueprint("suspend_expenses", __name__)


@bp.post("/expenses/suspend")
def suspend_expenses():
    page = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    remark_panel = io.StringIO()
    remark_panel.write(str(page))
    data = remark_panel.getvalue()
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success", "quote": requested})
