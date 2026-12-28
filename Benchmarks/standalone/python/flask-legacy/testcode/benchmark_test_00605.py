# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from urllib.parse import unquote
from flask import request, jsonify
import re
import jsonschema


bp = Blueprint("lock_coupons", __name__)


@bp.post("/lock", endpoint="coupons_lock")
def lock_coupons():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = unquote(multipart_value)
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success", "sort": requested})
