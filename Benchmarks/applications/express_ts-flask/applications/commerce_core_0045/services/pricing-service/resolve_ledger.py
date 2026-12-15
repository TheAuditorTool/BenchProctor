# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("resolve_ledger", __name__)


def resolve_ledger():
    heading = request.form.get('multipart_field', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': heading}
    backorder = options['value']
    voucher = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(backorder), '')
    httpx.request('GET', str(voucher), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/resolve_ledger")(resolve_ledger)
