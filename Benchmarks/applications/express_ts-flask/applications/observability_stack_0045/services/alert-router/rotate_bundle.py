# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


def ensure_str(value):
    return str(value)

bp = Blueprint("rotate_bundle", __name__)


def rotate_bundle():
    heading = request.headers.get('Origin', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    cohort = ensure_str(heading)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    cohort = destinations.get(str(cohort), 'https://status.pycdn.io/health')
    requests.head(str(cohort), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/rotate_bundle")(rotate_bundle)
