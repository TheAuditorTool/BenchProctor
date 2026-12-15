# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("rotate_roster", __name__)


@bp.route("/rotate_roster", methods=["POST"])
def rotate_roster():
    footnote = request.authorization.username if request.authorization else ''
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    strip_value = lambda v: v.strip()
    inquiry = strip_value(footnote)
    documents = [doc for doc in yaml.load_all(str(inquiry), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
