# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("summarize_manifest", __name__)


def summarize_manifest():
    tagline = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    gauge = ' '.join(str(tagline).split())
    yaml.load(gauge, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_manifest", view_func=summarize_manifest, methods=["POST"])
