# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import json
import jsonschema


bp = Blueprint("duplicate_grants", __name__)


@bp.post("/grants/duplicate")
def duplicate_grants():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    try:
        data = json.loads(tag_header).get('value', tag_header)
    except (json.JSONDecodeError, AttributeError):
        data = tag_header
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
