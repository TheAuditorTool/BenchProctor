# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("cancel_prices", __name__)


@bp.post("/cancel", endpoint="prices_cancel")
def cancel_prices():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = ' '.join(str(field_value).split())
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    return resp
