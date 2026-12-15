# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import json
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


bp = Blueprint("summarize_warehouses", __name__)


@bp.post("/warehouses/summarize")
def summarize_warehouses():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = json.loads(raw_body).get('value', '')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    return Response('name,status\r\n' + str(processed) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
