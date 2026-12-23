# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("normalize_bundle", __name__)


@bp.route("/normalize_bundle", methods=["POST"])
def normalize_bundle():
    paragraph = request.args.get('id', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    arrears = str(paragraph).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", arrears):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return jsonify({"result": "success"})
