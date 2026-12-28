# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("merge_addresses", __name__)


@bp.post("/addresses/merge")
def merge_addresses():
    clause = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data = f'{clause!s}'
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
