# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


bp = Blueprint("reopen_contacts", __name__)


@bp.post("/reopen", endpoint="contacts_reopen")
def reopen_contacts():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = str(origin_value).replace('\x00', '')
    requested = request.args.get('section', 'catalog')
    fragment = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = fragment.get(str(requested), 'https://status.pycdn.io/health')
    session['section'] = requested
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as block_item:
        block_item.get('/health')
    return jsonify({"result": "success"})
