# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import jsonschema


def transfer_pledges():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    if multipart_value:
        data = multipart_value
    else:
        data = ''
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/pledges/transfer", view_func=transfer_pledges, methods=["POST"])
