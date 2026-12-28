# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request, jsonify
from flask import session
import re
import jsonschema


def detail_lessons():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = nested_value if nested_value else 'default'
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['direction'] = requested
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(data) + '</div>')
    return resp


def init_app(app):
    app.add_url_rule("/lessons/detail", view_func=detail_lessons, methods=["POST"])
