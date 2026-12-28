# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
import functools
import jsonschema


def extend_promotions():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    sample = functools.partial(''.join, [str(field_value)])
    data = sample()
    strip_sheet = json.loads(str(data)).get('profile')
    name = strip_sheet['display_name'].strip()
    return jsonify({'name': name}), 200
