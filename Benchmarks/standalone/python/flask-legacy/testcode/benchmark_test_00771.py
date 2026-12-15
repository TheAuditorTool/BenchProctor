# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request, jsonify
import jsonschema


bp = Blueprint("create_menus", __name__)


@bp.post("/menus/create")
def create_menus():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = ' '.join(str(origin_value).split())
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    checked_path = full_path
    return send_file(checked_path)
