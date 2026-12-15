# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify
import jsonschema


bp = Blueprint("reopen_pickups", __name__)


@bp.post("/pickups/reopen")
def reopen_pickups():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    current_app.config['ACTIVE_TENANT'] = str(tag_header)
    return jsonify({"result": "success"})
