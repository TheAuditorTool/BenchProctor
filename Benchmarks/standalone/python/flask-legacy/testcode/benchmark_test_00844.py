# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from pathlib import Path


bp = Blueprint("transfer_grants", __name__)


@bp.post("/transfer", endpoint="grants_transfer")
def transfer_grants():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = '%s' % (origin_value,)
    Path('/var/app/data/' + str(data)).write_text('data')
    return jsonify({"result": "success"})
