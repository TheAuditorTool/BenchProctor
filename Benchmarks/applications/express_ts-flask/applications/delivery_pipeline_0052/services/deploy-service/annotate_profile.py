# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("annotate_profile", __name__)


def annotate_profile():
    synopsis = request.headers.get('Authorization', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    citation = str(synopsis).replace('\x00', '')
    subprocess.call(['echo', citation], shell=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_profile", view_func=annotate_profile, methods=["POST"])
