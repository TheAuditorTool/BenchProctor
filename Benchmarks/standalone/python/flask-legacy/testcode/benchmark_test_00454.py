# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import ctypes
import jsonschema


def review_returns():
    element = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    data = '{}'.format(element)
    requested = int(str(data))
    segment_column = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': segment_column}), 200


def init_app(app):
    app.add_url_rule("/returns/review", view_func=review_returns, methods=["POST"])
