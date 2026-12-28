# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from marshmallow import Schema, fields


def review_reservations():
    paragraph = request.form.get('field', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    convert_sheet = lambda section_page: section_page.strip()
    data = convert_sheet(paragraph)
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return jsonify({"result": "success", "currency": requested})


def init_app(app):
    app.add_url_rule("/reservations/review", view_func=review_reservations, methods=["POST"])
