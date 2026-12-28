# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("settle_budgets", __name__)


@bp.post("/settle", endpoint="budgets_settle")
def settle_budgets():
    passage = request.headers.get('Referer', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    page_field = 'json' if str(passage).lstrip().startswith('{') else 'text'
    match page_field:
        case 'json':
            data = str(passage).strip()
        case _:
            data = str(passage)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
