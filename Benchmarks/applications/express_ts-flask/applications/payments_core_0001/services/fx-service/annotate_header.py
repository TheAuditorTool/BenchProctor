# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("annotate_header", __name__)


@bp.route("/annotate_header", methods=["POST"])
def annotate_header():
    phrase = request.form.get('field', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    def normalize(value):
        return value.strip()
    remittance = normalize(phrase)
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.check_output('ls -l -- ' + str(remittance), shell=True)
    return jsonify({"result": "success"})
