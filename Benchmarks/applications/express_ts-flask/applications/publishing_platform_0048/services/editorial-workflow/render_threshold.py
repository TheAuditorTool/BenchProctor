# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("render_threshold", __name__)


def render_threshold():
    phrase = request.form.get('multipart_field', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    addendum, _sep, _rest = str(phrase).partition('\x00')
    parsed = json.JSONDecoder().decode(str(addendum))
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/render_threshold", view_func=render_threshold, methods=["POST"])
