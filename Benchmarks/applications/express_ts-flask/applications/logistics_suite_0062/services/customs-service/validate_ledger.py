# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("validate_ledger", __name__)


def validate_ledger():
    tagline = request.form.get('field', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    parcel = str(tagline).replace('\x00', '')
    subprocess.run(['echo', parcel], shell=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/validate_ledger", view_func=validate_ledger, methods=["POST"])
