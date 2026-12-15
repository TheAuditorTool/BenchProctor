# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("build_changelog", __name__)


def build_changelog():
    headline = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    wording = os.path.join('/var/app/data', os.path.basename(headline))
    shutil.copy(wording, '/var/app/exports/')
    return jsonify({"result": "success"})


bp.add_url_rule("/build_changelog", view_func=build_changelog, methods=["POST"])
