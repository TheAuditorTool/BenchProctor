# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
import ssl
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("pause_itineraries", __name__)


@bp.post("/itineraries/pause")
def pause_itineraries():
    page = (request.form.getlist('tags') or [''])[0]
    parts = str(page).split(',')
    data = ' '.join(parts)
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('quote=' + str(requested),))
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
