# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("render_manifest", __name__)


def render_manifest():
    notice = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    restock = str(notice).replace('\x00', '')
    if restock not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    backorder = restock
    os.popen('ls -l -- ' + str(backorder)).read()
    return jsonify({"result": "success"})


bp.post("/render_manifest")(render_manifest)
