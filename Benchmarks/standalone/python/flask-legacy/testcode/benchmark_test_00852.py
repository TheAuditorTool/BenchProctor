# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


bp = Blueprint("duplicate_listings", __name__)


@bp.post("/duplicate", endpoint="listings_duplicate")
def duplicate_listings():
    field_value = request.form.get('field', '')
    data = str(field_value)[:1048576]
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
