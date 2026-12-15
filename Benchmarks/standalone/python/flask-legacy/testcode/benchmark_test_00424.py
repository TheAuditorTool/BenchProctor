# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import re
import jsonschema


def suspend_rentals():
    upload_name = request.files['upload'].filename
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    if upload_name:
        data = upload_name
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    session.update({'data': str(processed)})
    return jsonify({"result": "success"})
