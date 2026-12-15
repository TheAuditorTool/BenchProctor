# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import jsonschema


def reassign_contacts():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = '{}'.format(header_value)
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return jsonify({'total_cents': int(total_cents)}), 200


def init_app(app):
    app.add_url_rule("/contacts/reassign", view_func=reassign_contacts, methods=["POST"])
