# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import functools
import jsonschema


def split_memberships():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    assemble = functools.partial(''.join, [str(field_value)])
    data = assemble()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if data not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    shutil.copy(checked_path, '/var/app/exports/')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/memberships/split", view_func=split_memberships, methods=["POST"])
