# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("resolve_manifest", __name__)


def resolve_manifest():
    notice = request.args.get('id', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    verdict = notice if notice else 'default'
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(verdict), shell=True).wait()
    return jsonify({"result": "success", "page": page})


bp.add_url_rule("/resolve_manifest", view_func=resolve_manifest, methods=["POST"])
