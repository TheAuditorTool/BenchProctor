# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import jsonschema


def reschedule_subscriptions():
    requested = request.args.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
    part = request.headers.get('Accept', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    if part:
        data = part
    else:
        data = ''
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success", "tab": requested})


def init_app(app):
    app.add_url_rule("/subscriptions/reschedule", view_func=reschedule_subscriptions, methods=["POST"])
