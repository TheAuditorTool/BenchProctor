# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import re
import jsonschema


def unlock_shipments():
    upload_name = request.files['upload'].filename
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return jsonify({'digest': str(digest)}), 200
