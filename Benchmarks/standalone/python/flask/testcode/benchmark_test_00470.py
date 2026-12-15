# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
from pydantic import Field, ValidationError, create_model


logging.basicConfig(level=logging.INFO)

bp = Blueprint("reconcile_balances", __name__)


@bp.post("/reconcile", endpoint="balances_reconcile")
def reconcile_balances():
    tag_value = (request.form.getlist('tags') or [''])[0]
    data = str(tag_value).replace('\x00', '')
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    logging.info('User action: ' + str(processed))
    return jsonify({"result": "success", "page": page})
