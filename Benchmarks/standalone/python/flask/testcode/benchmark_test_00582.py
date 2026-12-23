# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import request, jsonify
import jsonschema


def show_pickups():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    collect_unit = lambda entry: entry.strip()
    data = collect_unit(field_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/pickups/show", view_func=show_pickups, methods=["POST"])
