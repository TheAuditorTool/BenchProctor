# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("prune_summary", __name__)


@bp.route("/prune_summary", methods=["POST"])
def prune_summary():
    subtitle = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    handshake = f'{subtitle!s}'
    yaml.load(handshake, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
