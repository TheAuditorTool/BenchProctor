# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("fetch_index", __name__)


def fetch_index():
    caption = request.args.get('id', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    bulletin = ' '.join(str(caption).split())
    if bulletin not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    summary = bulletin
    subprocess.run(['sh'], input='ls -l -- ' + str(summary), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/fetch_index", view_func=fetch_index, methods=["POST"])
