# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("annotate_schedule", __name__)


def annotate_schedule():
    preface = request.form.get('multipart_field', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    entries = {'value': preface}
    gauge = entries.get('value', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    gauge = destinations.get(str(gauge), 'https://status.pycdn.io/health')
    httpx.request('GET', str(gauge), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/annotate_schedule")(annotate_schedule)
