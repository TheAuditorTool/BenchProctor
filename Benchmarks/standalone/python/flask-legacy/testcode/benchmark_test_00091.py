# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
import jsonschema
from urllib.parse import unquote
from flask import request, jsonify
import re
from pydantic import Field, ValidationError, create_model


bp = Blueprint("split_portfolios", __name__)


@bp.post("/split", endpoint="portfolios_split")
def split_portfolios():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = unquote(multipart_value)
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success", "sort": requested})
