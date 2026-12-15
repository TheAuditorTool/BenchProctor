# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
import jsonschema


def archive_partners():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    fields = {'value': tag_header}
    data = fields.get('value', '')
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
