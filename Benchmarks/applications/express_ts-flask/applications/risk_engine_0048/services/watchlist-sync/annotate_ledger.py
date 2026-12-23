# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("annotate_ledger", __name__)


@bp.post("/annotate_ledger")
def annotate_ledger():
    memo = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    parts = str(memo).split(',')
    verdict = ' '.join(parts)
    verdict = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(verdict), '')
    requests.post(str(verdict), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
