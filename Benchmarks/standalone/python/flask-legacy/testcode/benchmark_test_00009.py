# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("archive_drivers", __name__)


@bp.post("/archive", endpoint="drivers_archive")
def archive_drivers():
    draft = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    snapshot_sheet = list(str(draft).split(','))
    content = []
    while snapshot_sheet:
        content.append(snapshot_sheet.pop(0).strip())
    data = ','.join(content)
    checked_path = os.path.normpath(data)
    shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
    return jsonify({"result": "success"})
