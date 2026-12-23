# SPDX-License-Identifier: Apache-2.0
import shutil
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("load_manifest", __name__)


@bp.route("/load_manifest", methods=["POST"])
def load_manifest():
    transcript = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", transcript):
        return jsonify({'error': 'forbidden'}), 400
    shutil.copy('/var/app/data/' + str(transcript), '/var/app/exports/')
    return jsonify({"result": "success"})
