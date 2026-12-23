# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

bp = Blueprint("price_benefits", __name__)


@bp.post("/benefits/price")
def price_benefits():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = '{}'.format(user_id)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
