# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("duplicate_bids", __name__)


@bp.post("/duplicate", endpoint="bids_duplicate")
def duplicate_bids():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = '{}'.format(graphql_var)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
