# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import functools
import jsonschema


def schedule_workorders():
    caption = request.headers.get('User-Agent', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    heading_group = functools.partial(''.join, [str(caption)])
    data = heading_group()
    tool = shutil.which(str(data)) or ''
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200


def init_app(app):
    app.add_url_rule("/workorders/schedule", view_func=schedule_workorders, methods=["POST"])
