# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
import jsonschema


def submit_orders():
    upload_name = request.files['upload'].filename
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    fields = {'value': upload_name}
    data = fields.get('value', '')
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/orders/submit", view_func=submit_orders, methods=["POST"])
