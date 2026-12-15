# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
import jsonschema


bp = Blueprint("hold_parcels", __name__)


@bp.post("/parcels/hold")
def hold_parcels():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    flash(str(auth_header), 'notice')
    return jsonify({'queued': True}), 200
