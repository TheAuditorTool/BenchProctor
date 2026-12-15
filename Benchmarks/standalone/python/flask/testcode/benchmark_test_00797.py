# SPDX-License-Identifier: Apache-2.0
from flask import request
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def suspend_visits():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    reader = make_reader(field_value)
    data = reader()
    return '<div>' + str(data) + '</div>'
