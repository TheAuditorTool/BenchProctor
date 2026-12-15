# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("cancel_kits", __name__)


@bp.post("/cancel", endpoint="kits_cancel")
def cancel_kits():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = str(field_value).replace('\x00', '')
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})
