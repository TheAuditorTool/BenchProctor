# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("validate_profile", __name__)


def validate_profile():
    citation = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    persona = citation if citation else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    preface = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.get(str(preface), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/validate_profile")(validate_profile)
