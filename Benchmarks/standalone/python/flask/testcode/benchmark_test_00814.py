# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
import jsonschema
from flask import request, jsonify
from app_runtime import db
import contextvars


almanac_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("submit_transfers", __name__)


@bp.post("/transfers/submit")
def submit_transfers():
    requested = request.args.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('page=' + str(requested),))
    segment = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    almanac_batch.set(segment)
    data = almanac_batch.get()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})
