# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify
import jsonschema


def duplicate_itineraries():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = raw_body.decode('utf-8', 'ignore') if isinstance(raw_body, bytes) else raw_body
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/itineraries/duplicate", view_func=duplicate_itineraries, methods=["POST"])
