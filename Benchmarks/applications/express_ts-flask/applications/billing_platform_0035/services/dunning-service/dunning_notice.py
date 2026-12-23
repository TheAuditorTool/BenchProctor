# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("send_dunning_notice", __name__)


def send_dunning_notice():
    remittance = (request.get_json(silent=True) or {}).get("billing_payload", "")
    _request_doc = {'value': remittance}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remittance = _request_doc['value']
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return jsonify({"result": "success"})


bp.add_url_rule("/send_dunning_notice", view_func=send_dunning_notice, methods=["POST"])
