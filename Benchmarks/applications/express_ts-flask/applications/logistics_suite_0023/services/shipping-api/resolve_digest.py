# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("resolve_digest", __name__)


def resolve_digest():
    caption = request.headers.get('Authorization', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    parcel = ' '.join(str(caption).split())
    os.popen('ls -l -- ' + str(parcel)).read()
    return jsonify({"result": "success"})


bp.post("/resolve_digest")(resolve_digest)
