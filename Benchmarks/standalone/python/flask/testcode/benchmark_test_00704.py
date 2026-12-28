# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
import jsonschema


def reopen_contacts():
    entry = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    def present_leaf(section_column):
        return section_column.strip()
    data = present_leaf(entry)
    requested = request.args.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success", "threshold": requested})


def init_app(app):
    app.add_url_rule("/contacts/reopen", view_func=reopen_contacts, methods=["POST"])
