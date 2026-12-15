# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("merge_ledger", __name__)


def merge_ledger():
    tagline = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    gauge = ' '.join(str(tagline).split())
    shutil.copy('/var/app/data/' + str(gauge), '/var/app/exports/')
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_ledger", view_func=merge_ledger, methods=["POST"])
