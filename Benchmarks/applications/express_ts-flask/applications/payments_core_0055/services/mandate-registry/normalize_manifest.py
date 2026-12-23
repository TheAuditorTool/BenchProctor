# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import io
import jsonschema


bp = Blueprint("normalize_manifest", __name__)


def normalize_manifest():
    remark = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(remark))
    remittance = buffer.getvalue()
    parsed = json.JSONDecoder().decode(str(remittance))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/normalize_manifest")(normalize_manifest)
