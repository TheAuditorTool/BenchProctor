# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("annotate_report", __name__)


def annotate_report():
    snippet = request.args.get('id', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    note = bytes.fromhex(snippet).decode('utf-8', 'ignore')
    subprocess.Popen(['ls', '-l', '--', note], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_report", view_func=annotate_report, methods=["POST"])
