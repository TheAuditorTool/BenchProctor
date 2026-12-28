# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import request, jsonify
import jsonschema


logging.basicConfig(level=logging.INFO)

def unlock_milestones():
    card = request.get_data(as_text=True)
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    data = '{}'.format(card)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
