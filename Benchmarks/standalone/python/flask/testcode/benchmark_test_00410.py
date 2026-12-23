# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import Blueprint, request, jsonify
from flask import session


bp = Blueprint("archive_addresses", __name__)


@bp.post("/archive", endpoint="addresses_archive")
def archive_addresses():
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
        session['currency'] = requested
    tag_value = (request.form.getlist('tags') or [''])[0]
    def settle_piece(heading):
        return heading.strip()
    data = settle_piece(tag_value)
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
