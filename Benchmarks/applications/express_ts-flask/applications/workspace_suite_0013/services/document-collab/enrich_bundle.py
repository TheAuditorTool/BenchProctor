# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("enrich_bundle", __name__)


def enrich_bundle():
    notice = request.form.get('field', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    memo = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", memo):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.Popen('echo ' + str(memo), shell=True).wait()
    return jsonify({"result": "success"})


bp.add_url_rule("/enrich_bundle", view_func=enrich_bundle, methods=["POST"])
