# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def track_portfolios():
    section = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = '%s' % (section,)
    exec(str(data))
    return jsonify({"result": "success"})
