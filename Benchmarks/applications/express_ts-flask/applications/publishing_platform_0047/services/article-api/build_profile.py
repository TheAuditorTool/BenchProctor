# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import render_template_string
import re
import jsonschema


bp = Blueprint("build_profile", __name__)


def build_profile():
    synopsis = request.form.get('field', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    byline, _sep, _rest = str(synopsis).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(byline))


bp.add_url_rule("/build_profile", view_func=build_profile, methods=["POST"])
