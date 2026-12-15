# SPDX-License-Identifier: Apache-2.0
from flask import request
from flask import render_template_string
import jsonschema


def create_venues():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = field_value if field_value else 'default'
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
