# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("split_listings", __name__)


@bp.post("/split", endpoint="listings_split")
def split_listings():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    form = FormData(payload=json_value)
    data = form.payload
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
