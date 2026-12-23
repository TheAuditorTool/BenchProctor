# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import functools
import jsonschema


bp = Blueprint("reopen_bookings", __name__)


@bp.post("/reopen", endpoint="bookings_reopen")
def reopen_bookings():
    memo = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    section_leaf = functools.partial(''.join, [str(memo)])
    data = section_leaf()
    heading = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = heading.get(str(data), 'https://status.pycdn.io/health')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
