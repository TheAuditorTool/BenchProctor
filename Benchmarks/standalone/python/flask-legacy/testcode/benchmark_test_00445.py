# SPDX-License-Identifier: Apache-2.0
import httpx
import ssl
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def convert_item(page):
    def unfold_field():
        return page.strip()
    return unfold_field

bp = Blueprint("estimate_parcels", __name__)


@bp.post("/estimate", endpoint="parcels_estimate")
def estimate_parcels():
    title_slip = request.form.get('field', '')
    title_slip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title_slip})['value']
    detail = convert_item(title_slip)
    data = detail()
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
