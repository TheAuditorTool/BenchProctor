# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("estimate_purchases", __name__)


@bp.post("/purchases/estimate")
def estimate_purchases():
    chunk = (request.form.getlist('tags') or [''])[0]
    parts = str(chunk).split(',')
    data = ' '.join(parts)
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('quote=' + str(requested),))
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
