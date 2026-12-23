# SPDX-License-Identifier: Apache-2.0
import logging
from flask import request, jsonify
import jsonschema


logging.basicConfig(level=logging.INFO)

def notify_contacts():
    heading = request.cookies.get('session_token', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = bytes.fromhex(heading).decode('utf-8', 'ignore')
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success", "ratio": requested})


def init_app(app):
    app.add_url_rule("/contacts/notify", view_func=notify_contacts, methods=["POST"])
