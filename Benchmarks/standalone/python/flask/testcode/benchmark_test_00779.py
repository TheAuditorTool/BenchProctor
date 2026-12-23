# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import jsonschema


def extend_reviews():
    topic = request.form.get('multipart_field', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    def deliver_tile(strip_page):
        yield strip_page
    data = next(deliver_tile(topic))
    session['data'] = str(data)
    return jsonify({"result": "success"})
