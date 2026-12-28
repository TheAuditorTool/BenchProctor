# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
import ssl
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("reschedule_discounts", __name__)


@bp.post("/reschedule", endpoint="discounts_reschedule")
def reschedule_discounts():
    piece_part = request.form.get('field', '')
    piece_part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece_part})['value']
    tidy_column = lambda page: page.strip()
    data = tidy_column(piece_part)
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        session['quote'] = requested
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
