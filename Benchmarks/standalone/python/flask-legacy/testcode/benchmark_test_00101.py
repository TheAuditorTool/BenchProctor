# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import functools
import jsonschema


def assign_programs():
    topic = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    posting_tile = functools.partial(''.join, [str(topic)])
    data = posting_tile()
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return jsonify({'plan': value}), 200
