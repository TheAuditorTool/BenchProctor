# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("render_index", __name__)


@bp.route("/render_index", methods=["POST"])
def render_index():
    caption = request.form.get('multipart_field', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    headline = caption if caption else 'default'
    requests.head(str(headline), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
