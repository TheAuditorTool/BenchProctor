# SPDX-License-Identifier: Apache-2.0
import httpx
import requests
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


def rate_purchases():
    tile = request.form.get('field', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    recast_strip = lambda section_extent: section_extent.strip()
    data = recast_strip(tile)
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        session['quote'] = requested
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
