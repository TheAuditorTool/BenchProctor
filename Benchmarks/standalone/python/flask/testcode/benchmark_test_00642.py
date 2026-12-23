# SPDX-License-Identifier: Apache-2.0
from flask import flash
import re
from flask import request, jsonify
import functools
import jsonschema


def pin_trainings():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    topic = functools.partial(''.join, [str(tag_header)])
    data = topic()
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200


def init_app(app):
    app.add_url_rule("/trainings/pin", view_func=pin_trainings, methods=["POST"])
