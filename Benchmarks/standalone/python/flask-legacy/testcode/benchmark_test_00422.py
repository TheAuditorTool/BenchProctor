# SPDX-License-Identifier: Apache-2.0
from flask import request
import jsonschema


def suspend_carts():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = field_value if field_value else 'default'
    return '<div>' + str(data) + '</div>'


def init_app(app):
    app.add_url_rule("/carts/suspend", view_func=suspend_carts, methods=["POST"])
