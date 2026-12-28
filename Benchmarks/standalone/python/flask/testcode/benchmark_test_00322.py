# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
import jsonschema


def restore_ratings():
    piece = request.form.get('multipart_field', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    data = '{}'.format(piece)
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    exec(str(data))
    return jsonify({"result": "success", "sort": requested})


def init_app(app):
    app.add_url_rule("/ratings/restore", view_func=restore_ratings, methods=["POST"])
