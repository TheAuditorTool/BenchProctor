# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
import jsonschema


bp = Blueprint("duplicate_inspections", __name__)


@bp.post("/duplicate", endpoint="inspections_duplicate")
def duplicate_inspections():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = '%s' % (multipart_value,)
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
