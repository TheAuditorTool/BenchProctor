# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("dispatch_carrier", __name__)


def dispatch_carrier():
    remark = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    documents = [doc for doc in yaml.load_all(str(remark), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.post("/dispatch_carrier")(dispatch_carrier)
