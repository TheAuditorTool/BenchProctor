# SPDX-License-Identifier: Apache-2.0
import requests
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


@dataclass
class DossierPiece:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("show_leads", __name__)


@bp.post("/leads/show")
def show_leads():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    draft = DossierPiece(payload=origin_value)
    data = draft.payload
    requested = request.args.get('area', '')
    if requested:
        remark_row = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = remark_row.get(str(requested), 'https://status.pycdn.io/health')
        session['area'] = requested
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
