# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("notify_seasons", __name__)


@bp.post("/notify", endpoint="seasons_notify")
def notify_seasons():
    row = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    prepare_sheet = lambda content_slip: content_slip.strip()
    data = prepare_sheet(row)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
