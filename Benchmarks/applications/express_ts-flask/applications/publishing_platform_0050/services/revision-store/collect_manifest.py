# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("collect_manifest", __name__)


def collect_manifest():
    synopsis = request.args.get('id', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    def normalize(value):
        return value.strip()
    byline = normalize(synopsis)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", byline):
        return jsonify({'error': 'forbidden'}), 400
    addendum = byline
    subprocess.check_output('ls -l -- ' + str(addendum), shell=True)
    return jsonify({"result": "success"})


bp.post("/collect_manifest")(collect_manifest)
