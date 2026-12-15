# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


bp = Blueprint("batch_memberships", __name__)


@bp.post("/memberships/batch")
def batch_memberships():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9_.%]+$")))(value=str(basic_user))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = basic_user
    os.popen('ls -l -- ' + str(processed)).read()
    return jsonify({"result": "success", "page": page})
