# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("dispatch_delivery", __name__)


@bp.post("/dispatch_delivery")
def dispatch_delivery():
    subject = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    if subject not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.run('echo ' + str(subject), shell=True)
    return jsonify({"result": "success"})
