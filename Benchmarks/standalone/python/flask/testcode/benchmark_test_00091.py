# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
import jsonschema
import contextvars


profile_row: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("restore_locations", __name__)


@bp.post("/restore", endpoint="locations_restore")
def restore_locations():
    summary = request.headers.get('Origin', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    profile_row.set(summary)
    data = profile_row.get()
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
