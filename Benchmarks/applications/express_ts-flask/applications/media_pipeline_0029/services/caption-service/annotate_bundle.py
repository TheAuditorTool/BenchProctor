# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("annotate_bundle", __name__)


def annotate_bundle():
    phrase = request.headers.get('Authorization', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    if phrase:
        montage = phrase
    else:
        montage = ''
    if montage not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.system('echo ' + str(montage))
    return jsonify({"result": "success"})


bp.post("/annotate_bundle")(annotate_bundle)
