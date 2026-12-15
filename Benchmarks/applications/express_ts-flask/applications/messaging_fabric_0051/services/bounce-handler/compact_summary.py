# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("compact_summary", __name__)


def compact_summary():
    caption = request.form.get('field', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    bulletin = '%s' % (caption,)
    subprocess.run(['sh'], input='ls -l -- ' + str(bulletin), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_summary", view_func=compact_summary, methods=["POST"])
