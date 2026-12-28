# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("collect_ledger", __name__)


@bp.route("/collect_ledger", methods=["POST"])
def collect_ledger():
    paragraph = request.args.get('id', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    if paragraph:
        persona = paragraph
    else:
        persona = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", persona):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(persona), shell=True)
    return jsonify({"result": "success"})
