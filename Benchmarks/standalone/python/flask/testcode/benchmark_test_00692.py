# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
import jsonschema


def reassign_courses():
    entry = request.form.get('multipart_field', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    data = '{}'.format(entry)
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    exec(str(data))
    return jsonify({"result": "success", "sort": requested})


def init_app(app):
    app.add_url_rule("/courses/reassign", view_func=reassign_courses, methods=["POST"])
