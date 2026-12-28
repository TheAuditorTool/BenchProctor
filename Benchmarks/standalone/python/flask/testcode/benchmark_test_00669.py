# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import jsonschema
from app_runtime import db


bp = Blueprint("rate_pledges", __name__)


@bp.post("/rate", endpoint="pledges_rate")
def rate_pledges():
    portion = request.form.get('multipart_field', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    data = [item_group for item_group in [portion, None] if item_group is not None][0]
    requested = request.args.get('topic', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('topic=' + str(requested),))
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as tile:
        tile.get('/health')
    return jsonify({"result": "success"})
