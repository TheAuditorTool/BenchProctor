# SPDX-License-Identifier: Apache-2.0
import os
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("rate_parcels", __name__)


@bp.post("/rate", endpoint="parcels_rate")
def rate_parcels():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = unquote(field_value)
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})
