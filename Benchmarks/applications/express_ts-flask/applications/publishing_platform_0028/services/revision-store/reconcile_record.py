# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import subprocess
import jsonschema


bp = Blueprint("reconcile_record", __name__)


def reconcile_record():
    phrase = request.headers.get('Authorization', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    byline, _sep, _rest = str(phrase).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(byline), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/reconcile_record", view_func=reconcile_record, methods=["POST"])
