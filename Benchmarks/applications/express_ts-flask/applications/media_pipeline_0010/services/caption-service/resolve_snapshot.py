# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("resolve_snapshot", __name__)


def resolve_snapshot():
    phrase = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    rendition = re.fullmatch(r'(.*)', str(phrase), re.DOTALL).group(1)
    montage = os.path.join('/var/app/data', os.path.basename(rendition))
    os.replace('/var/app/uploads/incoming.tmp', montage)
    return jsonify({"result": "success"})


bp.post("/resolve_snapshot")(resolve_snapshot)
