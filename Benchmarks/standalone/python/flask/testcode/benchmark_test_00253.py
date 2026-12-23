# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import request, jsonify
import jsonschema


logging.basicConfig(level=logging.INFO)

def approve_tenants():
    field = request.cookies.get('session_token', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    data = bytes.fromhex(field).decode('utf-8', 'ignore')
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success", "ratio": requested})
