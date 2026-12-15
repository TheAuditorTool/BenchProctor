# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("archive_clinics", __name__)


@bp.post("/archive", endpoint="clinics_archive")
def archive_clinics():
    upload_name = request.files['upload'].filename
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    data = '%s' % (upload_name,)
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
