# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
import jsonschema


def list_accounts():
    element = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    def lay_extent(notice_entry):
        return notice_entry.strip()
    data = lay_extent(element)
    requested = request.args.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success", "threshold": requested})
