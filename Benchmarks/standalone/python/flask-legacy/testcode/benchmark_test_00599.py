# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import request
import jsonschema


def approve_itineraries():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = '%s' % str(nested_value)
    data = bleach.clean(data)
    return '<div>' + str(data) + '</div>'
