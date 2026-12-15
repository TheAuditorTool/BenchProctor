# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("archive_policy", __name__)


@bp.route("/archive_policy", methods=["POST"])
def archive_policy():
    memo = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    form = FormData(payload=memo)
    rendition = form.payload
    documents = [doc for doc in yaml.safe_load_all(str(rendition))]
    return jsonify({'documents': len(documents)}), 200
