# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
import io
from pydantic import Field, ValidationError, create_model


logging.basicConfig(level=logging.INFO)

bp = Blueprint("cancel_deliveries", __name__)


@bp.post("/deliveries/cancel")
def cancel_deliveries():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    buffer = io.StringIO()
    buffer.write(str(field_value))
    data = buffer.getvalue()
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success", "page": page})
