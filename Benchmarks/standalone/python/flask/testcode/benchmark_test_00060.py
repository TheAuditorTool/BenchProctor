# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
import re
import jsonschema


bp = Blueprint("reserve_seasons", __name__)


@bp.post("/seasons/reserve")
def reserve_seasons():
    row = request.form.get('multipart_field', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    convert_sheet = lambda outline_field: outline_field.strip()
    data = convert_sheet(row)
    requested = request.args.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success", "verbose": requested})
